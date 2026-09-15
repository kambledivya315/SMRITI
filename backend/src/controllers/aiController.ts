import { Request, Response } from 'express';
import { aiService } from '../services/aiService';
import { store } from '../services/store';

export const recommendDifficulty = async (req: Request, res: Response) => {
  const { patientId, gameType, score, accuracy, responseTime, attempts, currentDifficulty } = req.body;

  if (score === undefined || accuracy === undefined) {
    return res.status(400).json({ error: 'Score and accuracy are required for difficulty recommendation' });
  }

  const result = await aiService.recommendDifficulty({
    patientId: patientId || 'demo-patient',
    gameType: gameType || 'memory_match',
    score: Number(score),
    accuracy: Number(accuracy),
    responseTime: Number(responseTime) || 6.0,
    attempts: Number(attempts) || 1,
    currentDifficulty: currentDifficulty || 'medium',
  });

  return res.json(result);
};

export const recommendActivity = async (req: Request, res: Response) => {
  const { patientId, preferredLanguage } = req.body;
  const pId = patientId || 'patient-anita-101';

  const recentSessions = store.gameSessions
    .filter(s => s.patientId === pId)
    .slice(-10);

  const result = await aiService.recommendActivity({
    patientId: pId,
    recentSessions,
    preferredLanguage: preferredLanguage || 'en',
  });

  return res.json(result);
};
