import React, { useState, useEffect } from 'react';
import { GameDifficulty, GameTelemetry, AIDifficultyRecommendation } from '../types';
import { GameEngine } from './GameEngine';
import { Eye, CheckCircle2, RotateCcw, BrainCircuit, Timer } from 'lucide-react';
import { Button } from '../components/common/Button';

interface ObjectItem {
  id: string;
  name: string;
  nameHi: string;
  emoji: string;
}

const ALL_OBJECTS: ObjectItem[] = [
  { id: 'obj-1', name: 'Clay Tea Cup', nameHi: 'कुल्हड़ चाय', emoji: '☕' },
  { id: 'obj-2', name: 'Fresh Apple', nameHi: 'सेब', emoji: '🍎' },
  { id: 'obj-3', name: 'Traditional House', nameHi: 'घर', emoji: '🏠' },
  { id: 'obj-4', name: 'Marigold Flower', nameHi: 'गेंदे का फूल', emoji: '🌼' },
  { id: 'obj-5', name: 'Brass Bell', nameHi: 'घंटी', emoji: '🔔' },
  { id: 'obj-6', name: 'Mango', nameHi: 'आम', emoji: '🥭' },
  { id: 'obj-7', name: 'Sun Hat', nameHi: 'टोपी', emoji: '👒' },
  { id: 'obj-8', name: 'Hand Fan', nameHi: 'हाथ का पंखा', emoji: '🪭' },
  { id: 'obj-9', name: 'Water Pitcher', nameHi: 'घड़ा', emoji: '🏺' },
];

interface ObjectMemoryProps {
  initialDifficulty?: GameDifficulty;
  onGameComplete: (result: GameTelemetry) => Promise<AIDifficultyRecommendation | null>;
  onExit: () => void;
}

export const ObjectMemory: React.FC<ObjectMemoryProps> = ({
  initialDifficulty = 'easy',
  onGameComplete,
  onExit,
}) => {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(initialDifficulty);
  const [gameState, setGameState] = useState<'memorize' | 'recall' | 'completed'>('memorize');
  const [targetObjects, setTargetObjects] = useState<ObjectItem[]>([]);
  const [candidateChoices, setCandidateChoices] = useState<ObjectItem[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [countdown, setCountdown] = useState<number>(6);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [aiRec, setAiRec] = useState<AIDifficultyRecommendation | null>(null);

  const getTargetCount = (diff: GameDifficulty) => {
    switch (diff) {
      case 'easy': return 3;
      case 'medium': return 4;
      case 'hard': return 5;
    }
  };

  const startNewRound = (diff: GameDifficulty) => {
    const targetCount = getTargetCount(diff);
    const shuffled = [...ALL_OBJECTS].sort(() => Math.random() - 0.5);
    const targets = shuffled.slice(0, targetCount);
    const distractors = shuffled.slice(targetCount, targetCount + 4);

    const choices = [...targets, ...distractors].sort(() => Math.random() - 0.5);

    setTargetObjects(targets);
    setCandidateChoices(choices);
    setSelectedIds([]);
    setGameState('memorize');
    setCountdown(diff === 'easy' ? 7 : diff === 'medium' ? 6 : 5);
    setAiRec(null);
  };

  useEffect(() => {
    startNewRound(difficulty);
  }, [difficulty]);

  // Memorization countdown timer
  useEffect(() => {
    if (gameState !== 'memorize') return;

    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setGameState('recall');
      setStartTime(Date.now());
    }
  }, [countdown, gameState]);

  const handleToggleSelect = (id: string) => {
    if (gameState !== 'recall') return;
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(x => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleConfirmAnswer = async () => {
    const targetIds = new Set(targetObjects.map(t => t.id));
    let correctCount = 0;
    let wrongCount = 0;

    selectedIds.forEach(id => {
      if (targetIds.has(id)) correctCount++;
      else wrongCount++;
    });

    // Accuracy: proportion of targets correctly recalled minus penalty for wrong clicks
    const totalTargets = targetObjects.length;
    const accuracy = Math.max(0.1, (correctCount - wrongCount * 0.5) / totalTargets);

    const telemetry = GameEngine.finalizeGame({
      gameType: 'object_memory',
      difficulty,
      startTime,
      endTime: Date.now(),
      totalAttempts: selectedIds.length,
      correctAnswers: correctCount,
      totalQuestions: totalTargets,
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
            <span className="text-3xl">🏺</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Object Memory (वस्तु स्मरण)
            </h2>
          </div>
          <p className="text-base text-slate-500 mt-1">
            Observe the objects shown, remember them, and identify them when hidden.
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
              {level} ({getTargetCount(level)} items)
            </button>
          ))}
        </div>
      </div>

      {/* PHASE 1: Memorization Phase */}
      {gameState === 'memorize' && (
        <div className="bg-white rounded-3xl p-8 border border-sky-200 shadow-md text-center space-y-6 animate-in fade-in duration-200">
          <div className="inline-flex items-center space-x-2 px-5 py-2.5 bg-amber-50 text-amber-900 border border-amber-200 rounded-full font-bold text-lg">
            <Timer className="w-6 h-6 animate-spin text-amber-600" />
            <span>Memorize these objects! Time remaining: {countdown}s</span>
          </div>

          <p className="text-xl font-medium text-slate-700">
            Look closely at these {targetObjects.length} items:
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 py-4">
            {targetObjects.map((obj) => (
              <div
                key={obj.id}
                className="w-32 h-36 sm:w-36 sm:h-40 bg-sky-50 border-2 border-sky-300 rounded-3xl flex flex-col items-center justify-center p-3 shadow-md transform hover:scale-105 transition-transform"
              >
                <span className="text-5xl sm:text-6xl">{obj.emoji}</span>
                <span className="font-bold text-slate-800 text-sm sm:text-base mt-2">{obj.name}</span>
                <span className="text-xs text-slate-500">{obj.nameHi}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PHASE 2: Recall Phase */}
      {gameState === 'recall' && (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="text-center space-y-1">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900">
              Which objects did you see? (आपने कौन सी वस्तुएं देखी थीं?)
            </h3>
            <p className="text-base text-slate-500">
              Select all {targetObjects.length} objects from the choices below:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {candidateChoices.map((obj) => {
              const isSelected = selectedIds.includes(obj.id);
              return (
                <button
                  key={obj.id}
                  onClick={() => handleToggleSelect(obj.id)}
                  className={`p-4 rounded-2xl flex flex-col items-center justify-center border-2 transition-all transform active:scale-95 ${
                    isSelected
                      ? 'bg-sky-100 border-sky-600 shadow-md ring-2 ring-sky-300 scale-102'
                      : 'bg-slate-50 border-slate-200 hover:border-sky-300 hover:bg-white'
                  }`}
                >
                  <span className="text-5xl mb-2">{obj.emoji}</span>
                  <span className="font-bold text-slate-800 text-base">{obj.name}</span>
                  <span className="text-xs text-slate-500">{obj.nameHi}</span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-center pt-4">
            <Button
              variant="primary"
              size="elderly"
              onClick={handleConfirmAnswer}
              disabled={selectedIds.length === 0}
            >
              Confirm My Choices ({selectedIds.length} Selected)
            </Button>
          </div>
        </div>
      )}

      {/* PHASE 3: Completed Summary */}
      {gameState === 'completed' && (
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-3xl p-6 md:p-8 text-center space-y-5 shadow-xl animate-in zoom-in-95 duration-300">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h3 className="text-3xl font-black text-emerald-900">Recall Activity Completed!</h3>

          {/* AI Feedback */}
          {aiRec && (
            <div className="bg-white rounded-2xl p-5 border border-emerald-200 max-w-lg mx-auto text-left shadow-xs">
              <div className="flex items-center space-x-2 text-sky-700 font-bold text-sm mb-1">
                <BrainCircuit className="w-5 h-5 text-sky-600" />
                <span>AI Telemetry Assessment</span>
              </div>
              <p className="text-slate-700 text-base leading-relaxed font-medium">{aiRec.reason}</p>
              <div className="mt-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
                Target Difficulty: <span className="underline">{aiRec.recommendedDifficulty.toUpperCase()}</span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button
              variant="primary"
              size="elderly"
              onClick={() => {
                if (aiRec) setDifficulty(aiRec.recommendedDifficulty);
                else startNewRound(difficulty);
              }}
              icon={<RotateCcw className="w-5 h-5" />}
            >
              Play Another Round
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
