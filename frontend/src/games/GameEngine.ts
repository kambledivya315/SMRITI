import { GameType, GameDifficulty, GameTelemetry } from '../types';

export interface GameMetrics {
  gameType: GameType;
  difficulty: GameDifficulty;
  startTime: number;
  endTime?: number;
  totalAttempts: number;
  correctAnswers: number;
  totalQuestions: number;
  hintsUsed: number;
}

export class GameEngine {
  /**
   * Calculate final score (0-100), accuracy (0.0-1.0), and responseTime (seconds)
   */
  static finalizeGame(metrics: GameMetrics): GameTelemetry {
    const endTime = metrics.endTime || Date.now();
    const durationSeconds = Math.max(1, (endTime - metrics.startTime) / 1000);
    const averageResponseTime = parseFloat(
      (durationSeconds / Math.max(1, metrics.totalQuestions || metrics.totalAttempts)).toFixed(1)
    );

    const rawAccuracy =
      metrics.totalAttempts > 0
        ? metrics.correctAnswers / metrics.totalAttempts
        : metrics.correctAnswers / Math.max(1, metrics.totalQuestions);

    const accuracy = parseFloat(Math.min(1.0, Math.max(0.0, rawAccuracy)).toFixed(2));

    // Base score based on accuracy
    let baseScore = accuracy * 85;

    // Swiftness bonus if under target time
    const targetLatency = metrics.difficulty === 'easy' ? 15 : metrics.difficulty === 'medium' ? 10 : 7;
    if (averageResponseTime < targetLatency) {
      baseScore += 10;
    }

    // Small deduction for excessive hints
    baseScore -= Math.min(15, metrics.hintsUsed * 3);

    const finalScore = Math.min(100, Math.max(10, Math.round(baseScore)));

    return {
      gameType: metrics.gameType,
      difficulty: metrics.difficulty,
      score: finalScore,
      accuracy,
      responseTime: averageResponseTime,
      attempts: metrics.totalAttempts,
      hintsUsed: metrics.hintsUsed,
      completed: true,
      timestamp: new Date().toISOString(),
    };
  }
}
