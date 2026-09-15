import { Request, Response } from 'express';
import { store } from '../services/store';
import { aiService } from '../services/aiService';
import { GameSession } from '../types';

export const recordSession = async (req: Request, res: Response) => {
  const {
    patientId,
    gameType,
    difficulty,
    score,
    accuracy,
    responseTime,
    attempts,
    hintsUsed,
    completed,
    timestamp,
    syncedFromOffline,
  } = req.body;

  if (!patientId || !gameType || score === undefined || accuracy === undefined) {
    return res.status(400).json({ error: 'Missing required session telemetry fields' });
  }

  const newSession: GameSession = {
    id: `sess-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    patientId,
    gameType,
    difficulty: difficulty || 'easy',
    score: Math.min(100, Math.max(0, Number(score))),
    accuracy: Math.min(1.0, Math.max(0, Number(accuracy))),
    responseTime: Number(responseTime) || 5.0,
    attempts: Number(attempts) || 1,
    hintsUsed: Number(hintsUsed) || 0,
    completed: completed ?? true,
    timestamp: timestamp || new Date().toISOString(),
    syncedFromOffline: Boolean(syncedFromOffline),
  };

  store.gameSessions.push(newSession);

  // Update patient lastActive and status
  const patient = store.patients.get(patientId);
  if (patient) {
    patient.lastActive = newSession.timestamp;
    patient.currentStatus = 'active';
    store.patients.set(patientId, patient);
  }

  // Request AI adaptive difficulty recommendation
  const aiRecommendation = await aiService.recommendDifficulty({
    patientId,
    gameType,
    score: newSession.score,
    accuracy: newSession.accuracy,
    responseTime: newSession.responseTime,
    attempts: newSession.attempts,
    currentDifficulty: newSession.difficulty,
  });

  return res.status(201).json({
    success: true,
    session: newSession,
    aiRecommendation,
  });
};

export const getGameHistory = (req: Request, res: Response) => {
  const { patientId } = req.params;
  const { limit = 20 } = req.query;

  const history = store.gameSessions
    .filter(s => s.patientId === patientId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, Number(limit));

  return res.json({
    patientId,
    count: history.length,
    sessions: history,
  });
};
