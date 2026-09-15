import { config } from '../config';

interface DifficultyInput {
  patientId: string;
  gameType: string;
  score: number;
  accuracy: number;
  responseTime: number;
  attempts: number;
  currentDifficulty: string;
}

interface DifficultyResult {
  recommendedDifficulty: 'easy' | 'medium' | 'hard';
  confidence: number;
  reason: string;
  source: 'python_ml' | 'fallback_heuristic';
}

interface ActivityInput {
  patientId: string;
  recentSessions: any[];
  preferredLanguage?: string;
}

interface ActivityResult {
  game: string;
  difficulty: 'easy' | 'medium' | 'hard';
  reason: string;
  targetDomain: string;
  recommendedTimeMinutes: number;
  source: 'python_ml' | 'fallback_heuristic';
}

export class AIService {
  private aiUrl = config.aiServiceUrl;

  /**
   * Request adaptive difficulty from Python ML service, with safe fallback.
   */
  async recommendDifficulty(input: DifficultyInput): Promise<DifficultyResult> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000); // 2-second timeout

      const response = await fetch(`${this.aiUrl}/api/ai/recommend-difficulty`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data = (await response.json()) as any;
        return {
          recommendedDifficulty: data.recommendedDifficulty,
          confidence: data.confidence,
          reason: data.reason,
          source: 'python_ml',
        };
      }
    } catch (err) {
      // Python AI service not running or timed out; execute safe deterministic heuristic
    }

    return this.deterministicDifficultyFallback(input);
  }

  /**
   * Safe heuristic fallback complying with clinical elderly UX guidelines
   */
  private deterministicDifficultyFallback(input: DifficultyInput): DifficultyResult {
    const { score, accuracy, responseTime, currentDifficulty } = input;

    if (accuracy >= 0.85 && score >= 85 && responseTime <= 12) {
      if (currentDifficulty === 'easy') {
        return {
          recommendedDifficulty: 'medium',
          confidence: 0.88,
          reason: 'Consistently strong accuracy and steady response; advancing to medium complexity for stimulating variety.',
          source: 'fallback_heuristic',
        };
      }
      return {
        recommendedDifficulty: 'hard',
        confidence: 0.85,
        reason: 'Mastery demonstrated at current level; progressing to high-level challenge.',
        source: 'fallback_heuristic',
      };
    }

    if (accuracy < 0.60 || score < 60 || responseTime > 20) {
      if (currentDifficulty === 'hard') {
        return {
          recommendedDifficulty: 'medium',
          confidence: 0.86,
          reason: 'Pacing adjustment: Returning to a comfortable medium level to support confidence.',
          source: 'fallback_heuristic',
        };
      }
      return {
        recommendedDifficulty: 'easy',
        confidence: 0.90,
        reason: 'Supportive pace: Easy mode selected to reinforce foundational engagement.',
        source: 'fallback_heuristic',
      };
    }

    return {
      recommendedDifficulty: (currentDifficulty as any) || 'medium',
      confidence: 0.80,
      reason: 'Steady performance cadence: Maintaining current difficulty for comfortable reinforcement.',
      source: 'fallback_heuristic',
    };
  }

  /**
   * Request activity recommendation from Python service with fallback.
   */
  async recommendActivity(input: ActivityInput): Promise<ActivityResult> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);

      const response = await fetch(`${this.aiUrl}/api/ai/recommend-activity`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data = (await response.json()) as any;
        return {
          game: data.game,
          difficulty: data.difficulty,
          reason: data.reason,
          targetDomain: data.targetDomain,
          recommendedTimeMinutes: data.recommendedTimeMinutes || 10,
          source: 'python_ml',
        };
      }
    } catch (err) {
      // Fallback
    }

    // Default heuristic recommendation
    return {
      game: 'memory_match',
      difficulty: 'easy',
      reason: 'A calm, familiar memory exercise with cultural motifs is ideal to promote morning cognitive alertness.',
      targetDomain: 'memory',
      recommendedTimeMinutes: 10,
      source: 'fallback_heuristic',
    };
  }
}

export const aiService = new AIService();
