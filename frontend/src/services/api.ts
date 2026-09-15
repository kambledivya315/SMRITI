import {
  UserProfile,
  PatientInfo,
  GameSessionRecord,
  ReminderItem,
  CaregiverAlertItem,
  AIDifficultyRecommendation,
  AIActivityRecommendation,
  GameType,
  GameDifficulty,
} from '../types';
import {
  DEMO_USERS,
  DEMO_PATIENTS,
  INITIAL_REMINDERS,
  INITIAL_ALERTS,
  INITIAL_GAME_SESSIONS,
} from '../data/seedDemoData';
import { queueOfflineSession } from './offlineSync';

const BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Local storage keys for client resilience & demo mode
const LS_REMINDERS_KEY = 'smriti_local_reminders';
const LS_ALERTS_KEY = 'smriti_local_alerts';
const LS_SESSIONS_KEY = 'smriti_local_sessions';

function getLocalReminders(): ReminderItem[] {
  try {
    const raw = localStorage.getItem(LS_REMINDERS_KEY);
    if (!raw) {
      localStorage.setItem(LS_REMINDERS_KEY, JSON.stringify(INITIAL_REMINDERS));
      return INITIAL_REMINDERS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_REMINDERS;
  }
}

function saveLocalReminders(list: ReminderItem[]) {
  try {
    localStorage.setItem(LS_REMINDERS_KEY, JSON.stringify(list));
  } catch (e) {
    console.error('LocalStorage write error', e);
  }
}

function getLocalAlerts(): CaregiverAlertItem[] {
  try {
    const raw = localStorage.getItem(LS_ALERTS_KEY);
    if (!raw) {
      localStorage.setItem(LS_ALERTS_KEY, JSON.stringify(INITIAL_ALERTS));
      return INITIAL_ALERTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_ALERTS;
  }
}

function saveLocalAlerts(list: CaregiverAlertItem[]) {
  try {
    localStorage.setItem(LS_ALERTS_KEY, JSON.stringify(list));
  } catch (e) {
    console.error('LocalStorage write error', e);
  }
}

function getLocalSessions(): GameSessionRecord[] {
  try {
    const raw = localStorage.getItem(LS_SESSIONS_KEY);
    if (!raw) {
      localStorage.setItem(LS_SESSIONS_KEY, JSON.stringify(INITIAL_GAME_SESSIONS));
      return INITIAL_GAME_SESSIONS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_GAME_SESSIONS;
  }
}

function saveLocalSession(session: GameSessionRecord) {
  try {
    const list = getLocalSessions();
    list.unshift(session);
    localStorage.setItem(LS_SESSIONS_KEY, JSON.stringify(list));
  } catch (e) {
    console.error('LocalStorage write error', e);
  }
}

export const api = {
  // 1. Health check
  async checkHealth(): Promise<boolean> {
    try {
      const res = await fetch(`${BASE_URL}/health`, { signal: AbortSignal.timeout(1500) });
      return res.ok;
    } catch {
      return false;
    }
  },

  // 2. Profile
  async getProfile(userId: string): Promise<UserProfile> {
    try {
      const res = await fetch(`${BASE_URL}/auth/profile?userId=${encodeURIComponent(userId)}`, {
        signal: AbortSignal.timeout(2000),
      });
      if (res.ok) {
        const data = await res.json();
        return data.profile;
      }
    } catch {}
    // Fallback to demo profile
    return DEMO_USERS[userId] || DEMO_USERS.patient;
  },

  // 3. Patients
  async getPatients(params?: { caregiverId?: string; status?: string; search?: string }): Promise<PatientInfo[]> {
    try {
      const qs = new URLSearchParams();
      if (params?.caregiverId) qs.append('caregiverId', params.caregiverId);
      if (params?.status) qs.append('status', params.status);
      if (params?.search) qs.append('search', params.search);

      const res = await fetch(`${BASE_URL}/patients?${qs.toString()}`, { signal: AbortSignal.timeout(2000) });
      if (res.ok) {
        const data = await res.json();
        return data.patients;
      }
    } catch {}

    // Fallback filter locally
    let list = [...DEMO_PATIENTS];
    if (params?.status && params.status !== 'all') {
      list = list.filter(p => p.currentStatus === params.status);
    }
    if (params?.search) {
      const q = params.search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.location.toLowerCase().includes(q));
    }
    return list;
  },

  async getPatientById(id: string): Promise<PatientInfo | null> {
    try {
      const res = await fetch(`${BASE_URL}/patients/${id}`, { signal: AbortSignal.timeout(2000) });
      if (res.ok) {
        const data = await res.json();
        return data.patient;
      }
    } catch {}
    return DEMO_PATIENTS.find(p => p.id === id) || DEMO_PATIENTS[0];
  },

  async getPatientProgress(id: string) {
    try {
      const res = await fetch(`${BASE_URL}/patients/${id}/progress`, { signal: AbortSignal.timeout(2000) });
      if (res.ok) {
        return await res.json();
      }
    } catch {}

    // Fallback analytics
    const sessions = getLocalSessions().filter(s => s.patientId === id);
    const dailyMap: Record<string, { date: string; avgScore: number; gamesPlayed: number }> = {};
    sessions.forEach(s => {
      const date = s.timestamp.slice(5, 10);
      if (!dailyMap[date]) dailyMap[date] = { date, avgScore: 0, gamesPlayed: 0 };
      dailyMap[date].avgScore += s.score;
      dailyMap[date].gamesPlayed += 1;
    });

    const dailyTrend = Object.values(dailyMap).map(d => ({
      date: d.date,
      score: Math.round(d.avgScore / d.gamesPlayed),
      accuracy: Math.round(d.avgScore),
      gamesCount: d.gamesPlayed,
    }));

    // If empty, generate standard week trend
    if (dailyTrend.length === 0) {
      dailyTrend.push(
        { date: '09-03', score: 72, accuracy: 75, gamesCount: 2 },
        { date: '09-04', score: 75, accuracy: 78, gamesCount: 3 },
        { date: '09-05', score: 79, accuracy: 80, gamesCount: 2 },
        { date: '09-06', score: 77, accuracy: 82, gamesCount: 4 },
        { date: '09-07', score: 83, accuracy: 85, gamesCount: 3 },
        { date: '09-08', score: 80, accuracy: 82, gamesCount: 2 },
        { date: '09-09', score: 85, accuracy: 88, gamesCount: 2 }
      );
    }

    return {
      patientId: id,
      summary: {
        overallScore: 78,
        totalGamesPlayed: sessions.length || 18,
        recentTrend: 'improving',
        engagementStatus: 'active',
        lastActive: new Date().toISOString(),
      },
      dailyTrend,
      gameBreakdown: [
        { game: 'memory_match', name: 'MEMORY MATCH', sessions: 6, avgScore: 84 },
        { game: 'pattern_recognition', name: 'PATTERN RECOGNITION', sessions: 5, avgScore: 82 },
        { game: 'attention_game', name: 'ATTENTION GAME', sessions: 4, avgScore: 76 },
        { game: 'routine_recall', name: 'ROUTINE RECALL', sessions: 3, avgScore: 79 },
      ],
    };
  },

  // 4. Game Sessions & Telemetry
  async recordGameSession(sessionData: {
    patientId: string;
    gameType: GameType;
    difficulty: GameDifficulty;
    score: number;
    accuracy: number;
    responseTime: number;
    attempts: number;
    hintsUsed: number;
    completed: boolean;
  }): Promise<{ session: GameSessionRecord; aiRecommendation: AIDifficultyRecommendation }> {
    const timestamp = new Date().toISOString();
    const newRecord: GameSessionRecord = {
      ...sessionData,
      id: `sess-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp,
    };

    // Save locally first for guaranteed zero data loss
    saveLocalSession(newRecord);

    // If offline, push to IndexedDB queue for later sync
    if (!navigator.onLine) {
      await queueOfflineSession(newRecord);
      return {
        session: newRecord,
        aiRecommendation: this.calculateClientAIDifficulty(sessionData),
      };
    }

    try {
      const res = await fetch(`${BASE_URL}/games/session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...sessionData, timestamp }),
        signal: AbortSignal.timeout(3000),
      });

      if (res.ok) {
        const data = await res.json();
        return {
          session: data.session,
          aiRecommendation: data.aiRecommendation,
        };
      }
    } catch (e) {
      // Backend not running, queue for offline sync and use client heuristic
      await queueOfflineSession(newRecord);
    }

    return {
      session: newRecord,
      aiRecommendation: this.calculateClientAIDifficulty(sessionData),
    };
  },

  calculateClientAIDifficulty(session: {
    score: number;
    accuracy: number;
    responseTime: number;
    difficulty: GameDifficulty;
  }): AIDifficultyRecommendation {
    const { score, accuracy, responseTime, difficulty } = session;
    if (accuracy >= 0.85 && score >= 85 && responseTime <= 12) {
      const nextDiff = difficulty === 'easy' ? 'medium' : 'hard';
      return {
        recommendedDifficulty: nextDiff,
        confidence: 0.88,
        reason: 'Consistently strong accuracy and steady response; advancing to increase engaging stimulation.',
        source: 'fallback_heuristic',
      };
    }
    if (accuracy < 0.60 || score < 60 || responseTime > 20) {
      const nextDiff = difficulty === 'hard' ? 'medium' : 'easy';
      return {
        recommendedDifficulty: nextDiff,
        confidence: 0.89,
        reason: 'Pacing adjustment: Gentle mode selected to reinforce foundational engagement and confidence.',
        source: 'fallback_heuristic',
      };
    }
    return {
      recommendedDifficulty: difficulty,
      confidence: 0.82,
      reason: 'Steady performance cadence: Maintaining current difficulty for stable reinforcement.',
      source: 'fallback_heuristic',
    };
  },

  // 5. Reminders
  async getReminders(patientId: string): Promise<ReminderItem[]> {
    try {
      const res = await fetch(`${BASE_URL}/reminders/${patientId}`, { signal: AbortSignal.timeout(2000) });
      if (res.ok) {
        const data = await res.json();
        saveLocalReminders(data.reminders);
        return data.reminders;
      }
    } catch {}
    return getLocalReminders().filter(r => r.patientId === patientId);
  },

  async createReminder(reminder: Omit<ReminderItem, 'id' | 'status'>): Promise<ReminderItem> {
    const newRem: ReminderItem = {
      ...reminder,
      id: `rem-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      status: 'pending',
    };

    try {
      const res = await fetch(`${BASE_URL}/reminders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reminder),
        signal: AbortSignal.timeout(2000),
      });
      if (res.ok) {
        const data = await res.json();
        const list = getLocalReminders();
        list.push(data.reminder);
        saveLocalReminders(list);
        return data.reminder;
      }
    } catch {}

    const list = getLocalReminders();
    list.push(newRem);
    saveLocalReminders(list);
    return newRem;
  },

  async updateReminder(id: string, updates: Partial<ReminderItem>): Promise<ReminderItem | null> {
    const list = getLocalReminders();
    const idx = list.findIndex(r => r.id === id);
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...updates };
      saveLocalReminders(list);
    }

    try {
      const res = await fetch(`${BASE_URL}/reminders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
        signal: AbortSignal.timeout(2000),
      });
      if (res.ok) {
        const data = await res.json();
        return data.reminder;
      }
    } catch {}

    return idx !== -1 ? list[idx] : null;
  },

  async deleteReminder(id: string): Promise<boolean> {
    const list = getLocalReminders().filter(r => r.id !== id);
    saveLocalReminders(list);

    try {
      const res = await fetch(`${BASE_URL}/reminders/${id}`, {
        method: 'DELETE',
        signal: AbortSignal.timeout(2000),
      });
      return res.ok;
    } catch {
      return true;
    }
  },

  // 6. Caregiver Alerts
  async getAlerts(caregiverId: string): Promise<CaregiverAlertItem[]> {
    try {
      const res = await fetch(`${BASE_URL}/alerts/${caregiverId}`, { signal: AbortSignal.timeout(2000) });
      if (res.ok) {
        const data = await res.json();
        saveLocalAlerts(data.alerts);
        return data.alerts;
      }
    } catch {}
    return getLocalAlerts().filter(a => a.caregiverId === caregiverId);
  },

  async markAlertRead(id: string): Promise<boolean> {
    const list = getLocalAlerts();
    const alert = list.find(a => a.id === id);
    if (alert) {
      alert.read = true;
      saveLocalAlerts(list);
    }
    try {
      await fetch(`${BASE_URL}/alerts/${id}/read`, { method: 'PUT', signal: AbortSignal.timeout(1500) });
    } catch {}
    return true;
  },

  // 7. Activity Recommendation
  async getRecommendedActivity(patientId: string): Promise<AIActivityRecommendation> {
    try {
      const res = await fetch(`${BASE_URL}/ai/recommend-activity`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ patientId }),
        signal: AbortSignal.timeout(2000),
      });
      if (res.ok) {
        return await res.json();
      }
    } catch {}

    return {
      game: 'memory_match',
      difficulty: 'easy',
      reason: 'A calm, familiar memory exercise with cultural motifs is ideal to promote morning cognitive alertness.',
      targetDomain: 'memory',
      recommendedTimeMinutes: 10,
      source: 'fallback_heuristic',
    };
  },
};
