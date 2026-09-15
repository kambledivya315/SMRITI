import { Request, Response } from 'express';
import { store } from '../services/store';

export const getPatients = (req: Request, res: Response) => {
  const { caregiverId, status, search } = req.query;
  let patients = Array.from(store.patients.values());

  if (caregiverId) {
    patients = patients.filter(p => p.caregiverIds.includes(caregiverId as string));
  }

  if (status && status !== 'all') {
    patients = patients.filter(p => p.currentStatus === status);
  }

  if (search) {
    const q = (search as string).toLowerCase();
    patients = patients.filter(p => p.name.toLowerCase().includes(q) || p.location.toLowerCase().includes(q));
  }

  return res.json({ patients });
};

export const getPatientById = (req: Request, res: Response) => {
  const { id } = req.params;
  const patient = store.patients.get(id);

  if (!patient) {
    return res.status(404).json({ error: 'Patient not found' });
  }

  return res.json({ patient });
};

export const getPatientProgress = (req: Request, res: Response) => {
  const { id } = req.params;
  const patient = store.patients.get(id);

  if (!patient) {
    return res.status(404).json({ error: 'Patient not found' });
  }

  const patientSessions = store.gameSessions
    .filter(s => s.patientId === id)
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  // Aggregate daily statistics
  const dailyMap: Record<string, { date: string; avgScore: number; gamesPlayed: number; totalAccuracy: number }> = {};

  patientSessions.forEach(s => {
    const date = s.timestamp.split('T')[0];
    if (!dailyMap[date]) {
      dailyMap[date] = { date, avgScore: 0, gamesPlayed: 0, totalAccuracy: 0 };
    }
    dailyMap[date].gamesPlayed += 1;
    dailyMap[date].avgScore += s.score;
    dailyMap[date].totalAccuracy += s.accuracy;
  });

  const dailyTrend = Object.values(dailyMap).map(d => ({
    date: d.date.slice(5), // MM-DD
    score: Math.round(d.avgScore / d.gamesPlayed),
    accuracy: Math.round((d.totalAccuracy / d.gamesPlayed) * 100),
    gamesCount: d.gamesPlayed,
  }));

  // Game-wise domain breakdown
  const domainMetrics: Record<string, { count: number; totalScore: number }> = {
    memory_match: { count: 0, totalScore: 0 },
    object_memory: { count: 0, totalScore: 0 },
    pattern_recognition: { count: 0, totalScore: 0 },
    attention_game: { count: 0, totalScore: 0 },
    routine_recall: { count: 0, totalScore: 0 },
  };

  patientSessions.forEach(s => {
    if (domainMetrics[s.gameType]) {
      domainMetrics[s.gameType].count += 1;
      domainMetrics[s.gameType].totalScore += s.score;
    }
  });

  const gameBreakdown = Object.entries(domainMetrics).map(([game, data]) => ({
    game,
    name: game.replace('_', ' ').toUpperCase(),
    sessions: data.count,
    avgScore: data.count > 0 ? Math.round(data.totalScore / data.count) : 0,
  }));

  const totalSessions = patientSessions.length;
  const overallAvg = totalSessions > 0
    ? Math.round(patientSessions.reduce((acc, curr) => acc + curr.score, 0) / totalSessions)
    : patient.cognitiveBaseline.overallScore;

  return res.json({
    patientId: id,
    summary: {
      overallScore: overallAvg,
      totalGamesPlayed: totalSessions,
      recentTrend: overallAvg >= 75 ? 'improving' : overallAvg >= 60 ? 'stable' : 'attention_recommended',
      engagementStatus: patient.currentStatus,
      lastActive: patient.lastActive,
    },
    dailyTrend,
    gameBreakdown,
  });
};
