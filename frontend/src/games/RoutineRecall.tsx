import React, { useState, useEffect } from 'react';
import { GameDifficulty, GameTelemetry, AIDifficultyRecommendation } from '../types';
import { GameEngine } from './GameEngine';
import { CheckCircle2, RotateCcw, BrainCircuit, ArrowDown, MoveUp, MoveDown } from 'lucide-react';
import { Button } from '../components/common/Button';

interface RoutineStep {
  id: string;
  order: number;
  name: string;
  nameHi: string;
  emoji: string;
  timeHint: string;
}

const DEFAULT_ROUTINE: RoutineStep[] = [
  { id: 'step-1', order: 1, name: 'Wake Up & Gratitude', nameHi: 'सुबह उठना व प्रार्थना', emoji: '🌅', timeHint: '06:00 AM' },
  { id: 'step-2', order: 2, name: 'Fresh Morning Tea', nameHi: 'गरम सुबह की चाय', emoji: '☕', timeHint: '07:00 AM' },
  { id: 'step-3', order: 3, name: 'Morning Medicine', nameHi: 'सुबह की दवाई', emoji: '💊', timeHint: '08:30 AM' },
  { id: 'step-4', order: 4, name: 'Gentle Garden Stroll', nameHi: 'बगीचे में टहलना', emoji: '🚶', timeHint: '10:00 AM' },
  { id: 'step-5', order: 5, name: 'Nutritious Lunch', nameHi: 'दोपहर का भोजन', emoji: '🍲', timeHint: '01:00 PM' },
];

interface RoutineRecallProps {
  initialDifficulty?: GameDifficulty;
  onGameComplete: (result: GameTelemetry) => Promise<AIDifficultyRecommendation | null>;
  onExit: () => void;
}

export const RoutineRecall: React.FC<RoutineRecallProps> = ({
  initialDifficulty = 'easy',
  onGameComplete,
  onExit,
}) => {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(initialDifficulty);
  const [gameState, setGameState] = useState<'study' | 'reorder' | 'completed'>('study');
  const [studySteps, setStudySteps] = useState<RoutineStep[]>([]);
  const [userOrderedSteps, setUserOrderedSteps] = useState<RoutineStep[]>([]);
  const [startTime, setStartTime] = useState(Date.now());
  const [aiRec, setAiRec] = useState<AIDifficultyRecommendation | null>(null);

  const getStepCount = (diff: GameDifficulty) => {
    switch (diff) {
      case 'easy': return 3;
      case 'medium': return 4;
      case 'hard': return 5;
    }
  };

  const startNewGame = (diff: GameDifficulty) => {
    const count = getStepCount(diff);
    const chosen = DEFAULT_ROUTINE.slice(0, count);
    setStudySteps(chosen);

    // Create scrambled copy for user to reorder
    const scrambled = [...chosen].sort(() => Math.random() - 0.5);
    setUserOrderedSteps(scrambled);

    setGameState('study');
    setAiRec(null);
  };

  useEffect(() => {
    startNewGame(difficulty);
  }, [difficulty]);

  const handleStartReorder = () => {
    setGameState('reorder');
    setStartTime(Date.now());
  };

  const moveStep = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= userOrderedSteps.length) return;

    const list = [...userOrderedSteps];
    const temp = list[index];
    list[index] = list[targetIdx];
    list[targetIdx] = temp;
    setUserOrderedSteps(list);
  };

  const handleVerifyOrder = async () => {
    let correctPositions = 0;
    userOrderedSteps.forEach((step, idx) => {
      if (step.order === idx + 1) {
        correctPositions++;
      }
    });

    const total = userOrderedSteps.length;
    const telemetry = GameEngine.finalizeGame({
      gameType: 'routine_recall',
      difficulty,
      startTime,
      endTime: Date.now(),
      totalAttempts: total,
      correctAnswers: correctPositions,
      totalQuestions: total,
      hintsUsed: 0,
    });

    setGameState('completed');
    const rec = await onGameComplete(telemetry);
    if (rec) setAiRec(rec);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-3xl">📅</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Daily Routine Recall (दिनचर्या स्मरण)
            </h2>
          </div>
          <p className="text-base text-slate-500 mt-1">
            Remember the healthy chronological routine and arrange it in the right order.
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
              {level} ({getStepCount(level)} steps)
            </button>
          ))}
        </div>
      </div>

      {/* PHASE 1: Study Phase */}
      {gameState === 'study' && (
        <div className="bg-white rounded-3xl p-8 border border-sky-200 shadow-sm space-y-6 text-center">
          <h3 className="text-2xl font-bold text-slate-800">
            Read and remember the order of these {studySteps.length} activities:
          </h3>

          <div className="max-w-lg mx-auto space-y-3 py-2">
            {studySteps.map((step, idx) => (
              <div
                key={step.id}
                className="flex items-center space-x-4 p-4 rounded-2xl bg-sky-50/70 border border-sky-200 text-left"
              >
                <span className="w-9 h-9 rounded-full bg-sky-700 text-white font-bold flex items-center justify-center text-lg">
                  {idx + 1}
                </span>
                <span className="text-3xl">{step.emoji}</span>
                <div className="flex-1">
                  <p className="font-bold text-slate-900 text-lg">{step.name}</p>
                  <p className="text-xs text-slate-500">{step.nameHi}</p>
                </div>
                <span className="text-xs font-semibold text-sky-800 bg-white px-2.5 py-1 rounded-lg border border-sky-200">
                  {step.timeHint}
                </span>
              </div>
            ))}
          </div>

          <Button variant="primary" size="elderly" onClick={handleStartReorder}>
            I'm Ready to Arrange Them!
          </Button>
        </div>
      )}

      {/* PHASE 2: Reorder Phase */}
      {gameState === 'reorder' && (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="text-center space-y-1">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900">
              Arrange into the Correct Order
            </h3>
            <p className="text-slate-500 text-base">
              Use the Up (▲) and Down (▼) buttons on each card to place earlier activities at the top:
            </p>
          </div>

          <div className="max-w-xl mx-auto space-y-3 py-2">
            {userOrderedSteps.map((step, idx) => (
              <div
                key={step.id}
                className="flex items-center space-x-3 p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 shadow-xs"
              >
                <span className="w-8 h-8 rounded-full bg-slate-300 text-slate-800 font-bold flex items-center justify-center text-base">
                  {idx + 1}
                </span>
                <span className="text-4xl">{step.emoji}</span>
                <div className="flex-1">
                  <p className="font-bold text-slate-900 text-lg">{step.name}</p>
                  <p className="text-xs text-slate-500">{step.nameHi}</p>
                </div>

                <div className="flex flex-col space-y-1">
                  <button
                    onClick={() => moveStep(idx, 'up')}
                    disabled={idx === 0}
                    className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-sky-50 text-slate-700 disabled:opacity-30"
                    aria-label="Move up"
                  >
                    <MoveUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => moveStep(idx, 'down')}
                    disabled={idx === userOrderedSteps.length - 1}
                    className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-sky-50 text-slate-700 disabled:opacity-30"
                    aria-label="Move down"
                  >
                    <MoveDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center pt-2">
            <Button variant="primary" size="elderly" onClick={handleVerifyOrder}>
              Verify My Routine
            </Button>
          </div>
        </div>
      )}

      {/* PHASE 3: Completion */}
      {gameState === 'completed' && (
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-3xl p-6 md:p-8 text-center space-y-5 shadow-xl animate-in zoom-in-95 duration-300">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h3 className="text-3xl font-black text-emerald-900">Routine Recalled!</h3>

          {aiRec && (
            <div className="bg-white rounded-2xl p-5 border border-emerald-200 max-w-lg mx-auto text-left shadow-xs">
              <div className="flex items-center space-x-2 text-sky-700 font-bold text-sm mb-1">
                <BrainCircuit className="w-5 h-5 text-sky-600" />
                <span>AI Cognitive Evaluation</span>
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
