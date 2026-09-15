import React, { useState, useEffect } from 'react';
import { GameDifficulty, GameTelemetry, AIDifficultyRecommendation } from '../types';
import { GameEngine } from './GameEngine';
import { CheckCircle2, RotateCcw, BrainCircuit, Search } from 'lucide-react';
import { Button } from '../components/common/Button';

interface AttentionQuestion {
  baseEmoji: string;
  oddEmoji: string;
  oddIndex: number;
  gridSize: number; // e.g. 9 (3x3), 16 (4x4), 25 (5x5)
  description: string;
}

interface AttentionGameProps {
  initialDifficulty?: GameDifficulty;
  onGameComplete: (result: GameTelemetry) => Promise<AIDifficultyRecommendation | null>;
  onExit: () => void;
}

export const AttentionGame: React.FC<AttentionGameProps> = ({
  initialDifficulty = 'easy',
  onGameComplete,
  onExit,
}) => {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(initialDifficulty);
  const [rounds, setRounds] = useState<AttentionQuestion[]>([]);
  const [currentRound, setCurrentRound] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [startTime, setStartTime] = useState(Date.now());
  const [aiRec, setAiRec] = useState<AIDifficultyRecommendation | null>(null);

  const generateRounds = (diff: GameDifficulty): AttentionQuestion[] => {
    const pairs = [
      { base: '🍎', odd: '🍅', desc: 'Find the tomato among red apples' },
      { base: '🌺', odd: '🌸', desc: 'Find the sakura blossom among hibiscus' },
      { base: '🍃', odd: '🌿', desc: 'Find the herb sprig among tea leaves' },
      { base: '🦊', odd: '🐺', desc: 'Find the wolf among foxes' },
      { base: '🥁', odd: '🪘', desc: 'Find the distinct hand drum' },
    ];

    const size = diff === 'easy' ? 9 : diff === 'medium' ? 16 : 25;

    return pairs.slice(0, 3).map((p) => ({
      baseEmoji: p.base,
      oddEmoji: p.odd,
      oddIndex: Math.floor(Math.random() * size),
      gridSize: size,
      description: p.desc,
    }));
  };

  const startNewGame = (diff: GameDifficulty) => {
    const list = generateRounds(diff);
    setRounds(list);
    setCurrentRound(0);
    setAttempts(0);
    setCorrectAnswers(0);
    setSelectedIdx(null);
    setIsCompleted(false);
    setAiRec(null);
    setStartTime(Date.now());
  };

  useEffect(() => {
    startNewGame(difficulty);
  }, [difficulty]);

  const handleTileClick = (index: number) => {
    if (selectedIdx !== null || isCompleted) return;

    setSelectedIdx(index);
    setAttempts(prev => prev + 1);

    const isOddOne = index === rounds[currentRound].oddIndex;
    if (isOddOne) {
      setCorrectAnswers(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentRound + 1 < rounds.length) {
        setCurrentRound(prev => prev + 1);
        setSelectedIdx(null);
      } else {
        finishGame(correctAnswers + (isOddOne ? 1 : 0), attempts + 1);
      }
    }, 1000);
  };

  const finishGame = async (finalCorrect: number, finalAttempts: number) => {
    setIsCompleted(true);
    const telemetry = GameEngine.finalizeGame({
      gameType: 'attention_game',
      difficulty,
      startTime,
      endTime: Date.now(),
      totalAttempts: finalAttempts,
      correctAnswers: finalCorrect,
      totalQuestions: rounds.length,
      hintsUsed: 0,
    });

    const rec = await onGameComplete(telemetry);
    if (rec) setAiRec(rec);
  };

  const round = rounds[currentRound];
  const gridColsClass =
    round?.gridSize === 9
      ? 'grid-cols-3'
      : round?.gridSize === 16
      ? 'grid-cols-4'
      : 'grid-cols-5';

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-3xl">🔍</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Attention Game (एकाग्रता खेल)
            </h2>
          </div>
          <p className="text-base text-slate-500 mt-1">
            Focus closely and tap the one item that is different from the others.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-2xl">
          {(['easy', 'medium', 'hard'] as GameDifficulty[]).map((level) => (
            <button
              key={level}
              onClick={() => setDifficulty(level)}
              className={`px-4 py-2 rounded-xl text-sm font-bold capitalize transition-all ${
                difficulty === level ? 'bg-sky-700 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {!isCompleted && round && (
        <div className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between text-base font-bold text-slate-600 border-b border-slate-100 pb-3">
            <span>Round {currentRound + 1} of {rounds.length}</span>
            <span className="text-teal-700">{round.description}</span>
          </div>

          <div className={`grid ${gridColsClass} gap-3 sm:gap-4 max-w-xl mx-auto py-4`}>
            {Array.from({ length: round.gridSize }).map((_, idx) => {
              const isOdd = idx === round.oddIndex;
              const emoji = isOdd ? round.oddEmoji : round.baseEmoji;
              const isSelected = selectedIdx === idx;

              let style = 'bg-slate-50 border-2 border-slate-200 hover:border-sky-400 hover:bg-sky-50';
              if (selectedIdx !== null) {
                if (isOdd) {
                  style = 'bg-emerald-100 border-2 border-emerald-500 ring-4 ring-emerald-200';
                } else if (isSelected) {
                  style = 'bg-rose-100 border-2 border-rose-500';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleTileClick(idx)}
                  disabled={selectedIdx !== null}
                  className={`aspect-square rounded-2xl sm:rounded-3xl text-3xl sm:text-5xl flex items-center justify-center transition-all transform active:scale-95 cursor-pointer shadow-xs ${style}`}
                  aria-label={`Item ${idx + 1}`}
                >
                  {emoji}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Completion */}
      {isCompleted && (
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-3xl p-6 md:p-8 text-center space-y-5 shadow-xl animate-in zoom-in-95 duration-300">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h3 className="text-3xl font-black text-emerald-900">Sharp Observation!</h3>
          <p className="text-lg text-emerald-800">
            You successfully identified the unique objects with strong visual attention.
          </p>

          {aiRec && (
            <div className="bg-white rounded-2xl p-5 border border-emerald-200 max-w-lg mx-auto text-left shadow-xs">
              <div className="flex items-center space-x-2 text-sky-700 font-bold text-sm mb-1">
                <BrainCircuit className="w-5 h-5 text-sky-600" />
                <span>AI Recommendation</span>
              </div>
              <p className="text-slate-700 text-base leading-relaxed font-medium">{aiRec.reason}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button
              variant="primary"
              size="elderly"
              onClick={() => {
                if (aiRec) setDifficulty(aiRec.recommendedDifficulty);
                else startNewGame(difficulty);
              }}
              icon={<RotateCcw className="w-5 h-5" />}
            >
              Play Again
            </Button>
            <Button variant="outline" size="elderly" onClick={onExit}>
              Back to Dashboard
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
