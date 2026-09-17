export type UserRole = 'patient' | 'caregiver' | 'healthcareWorker' | 'admin';

export type SupportedLanguage = 'en' | 'hi' | 'as';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  language: SupportedLanguage;
  district?: string;
  state?: string;
  avatarUrl?: string;
}

export type GameType =
  | 'memory_match'
  | 'object_memory'
  | 'pattern_recognition'
  | 'attention_game'
  | 'routine_recall';

export type GameDifficulty = 'easy' | 'medium' | 'hard';

export interface GameTelemetry {
  gameType: GameType;
  difficulty: GameDifficulty;
  score: number;        // 0 to 100
  accuracy: number;     // 0.0 to 1.0
  responseTime: number; // in seconds
  attempts: number;
  hintsUsed: number;
  completed: boolean;
  timestamp: string;
}

export interface GameSessionRecord extends GameTelemetry {
  id: string;
  patientId: string;
  syncedFromOffline?: boolean;
}

export interface AIDifficultyRecommendation {
  recommendedDifficulty: GameDifficulty;
  confidence: number;
  reason: string;
  source: 'python_ml' | 'fallback_heuristic';
}

export interface AIActivityRecommendation {
  game: GameType;
  difficulty: GameDifficulty;
  reason: string;
  targetDomain: string;
  recommendedTimeMinutes: number;
  source: 'python_ml' | 'fallback_heuristic';
}

export interface ReminderItem {
  id: string;
  patientId: string;
  title: string;
  type: 'medicine' | 'hydration' | 'activity' | 'appointment' | 'custom';
  time: string; // HH:MM
  date?: string;
  repeat: 'daily' | 'weekly' | 'none';
  status: 'pending' | 'completed' | 'missed';
  notes?: string;
  completedAt?: string;
}

export interface CaregiverAlertItem {
  id: string;
  caregiverId: string;
  patientId: string;
  patientName: string;
  type: 'missed_reminder' | 'activity_change' | 'attention_recommended';
  title: string;
  message: string;
  severity: 'low' | 'medium' | 'high';
  read: boolean;
  createdAt: string;
}

export interface PatientInfo {
  id: string;
  name: string;
  age: number;
  gender: string;
  location: string;
  state: string;
  language: SupportedLanguage;
  emergencyContact: {
    name: string;
    phone: string;
    relation: string;
  };
  cognitiveBaseline: {
    memoryScore: number;
    attentionScore: number;
    patternScore: number;
    routineScore: number;
    overallScore: number;
  };
  currentStatus: 'active' | 'low_activity' | 'attention_recommended';
  lastActive: string;
}

export interface CulturalItem {
  id: string;
  name: string;
  nameHi: string;
  nameAs?: string;
  category: 'nature' | 'food' | 'music' | 'craft' | 'festival';
  state: string; // e.g., Assam, Nagaland, Meghalaya
  emoji: string;
  description: string;
}
