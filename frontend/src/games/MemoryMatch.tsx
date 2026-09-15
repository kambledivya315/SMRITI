import React, { useState, useEffect, useRef } from 'react';
import { GameDifficulty, GameTelemetry, AIDifficultyRecommendation } from '../types';
import { GameEngine } from './GameEngine';
import culturalItems from '../data/culturalContent.json';
import { CheckCircle2, RotateCcw, Award, Sparkles, BrainCircuit } from 'lucide-react';
import { Button } from '../components/common/Button';

interface CardItem {
  uid: string;
  itemId: string;
  name: string;
  nameHi: string;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface MemoryMatchProps {
  initialDifficulty?: GameDifficulty;
  onGameComplete: (result: GameTelemetry) => Promise<AIDifficultyRecommendation | null>;
  onExit: () => void;
}

export const MemoryMatch: React.FC<MemoryMatchProps> = ({
  initialDifficulty = 'easy',
  onGameComplete,
  onExit,
}) => {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(initialDifficulty);
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [isCompleted, setIsCompleted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [aiRec, setAiRec] = useState<AIDifficultyRecommendation | null>(null);

  const getPairCount = (diff: GameDifficulty) => {
    switch (diff) {
      case 'easy': return 3;   // 6 cards
      case 'medium': return 6; // 12 cards
      case 'hard': return 9;   // 18 cards
    }
  };

  const initGame = (diff: GameDifficulty) => {
    const pairCount = getPairCount(diff);
    const selected = [...culturalItems].slice(0, pairCount);
    const deck: CardItem[] = [];

    selected.forEach((item, index) => {
      deck.push({
        uid: `${item.id}-a`,
        itemId: item.id,
        name: item.name,
        nameHi: item.nameHi,
        emoji: item.emoji,
        isFlipped: false,
        isMatched: false,
      });
      deck.push({
        uid: `${item.id}-b`,
        itemId: item.id,
        name: item.name,
        nameHi: item.nameHi,
        emoji: item.emoji,
        isFlipped: false,
        isMatched: false,
      });
    });

    // Shuffle deck
    deck.sort(() => Math.random() - 0.5);

    setCards(deck);
    setFlippedIndices([]);
    setMoves(0);
    setMatchedPairs(0);
    setIsCompleted(false);
    setIsProcessing(false);
    setHintsUsed(0);
    setAiRec(null);
    setStartTime(Date.now());
  };

  useEffect(() => {
    initGame(difficulty);
  }, [difficulty]);

  const handleCardClick = (index: number) => {
    if (isProcessing || cards[index].isFlipped || cards[index].isMatched) {
      return;
    }

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setIsProcessing(true);
      setMoves(prev => prev + 1);

      const [firstIdx, secondIdx] = newFlipped;
      const firstCard = newCards[firstIdx];
      const secondCard = newCards[secondIdx];

      if (firstCard.itemId === secondCard.itemId) {
        // Matched!
        setTimeout(() => {
          newCards[firstIdx].isMatched = true;
          newCards[secondIdx].isMatched = true;
          setCards([...newCards]);
          setFlippedIndices([]);
          setIsProcessing(false);

          const newMatched = matchedPairs + 1;
          setMatchedPairs(newMatched);

          if (newMatched === getPairCount(difficulty)) {
            finishGame();
          }
        }, 500);
      } else {
        // Not matched, flip back
        setTimeout(() => {
          newCards[firstIdx].isFlipped = false;
          newCards[secondIdx].isFlipped = false;
          setCards([...newCards]);
          setFlippedIndices([]);
          setIsProcessing(false);
        }, 1200);
      }
    }
  };

  const finishGame = async () => {
    setIsCompleted(true);
    const pairCount = getPairCount(difficulty);
    const telemetry = GameEngine.finalizeGame({
      gameType: 'memory_match',
      difficulty,
      startTime,
      endTime: Date.now(),
      totalAttempts: Math.max(pairCount, moves),
      correctAnswers: pairCount,
      totalQuestions: pairCount,
      hintsUsed,
    });

    const rec = await onGameComplete(telemetry);
    if (rec) setAiRec(rec);
  };

  const handleUseHint = () => {
    if (isProcessing || isCompleted) return;
    setHintsUsed(prev => prev + 1);
    // Briefly flash unmatched cards
    const updated = cards.map(c => ({ ...c, isFlipped: true }));
    setCards(updated);
    setTimeout(() => {
      setCards(cards.map(c => ({ ...c, isFlipped: c.isMatched })));
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header & Stats Bar */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-3xl">🎴</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Memory Match (स्मृति मिलान)
            </h2>
          </div>
          <p className="text-base text-slate-500 mt-1">
            Tap cards to find matching North Eastern cultural symbols.
          </p>
        </div>

        {/* Difficulty Selector */}
        <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-2xl">
          {(['easy', 'medium', 'hard'] as GameDifficulty[]).map((level) => (
            <button
              key={level}
              onClick={() => setDifficulty(level)}
              className={`px-4 py-2 rounded-xl text-sm font-bold capitalize transition-all ${
                difficulty === level
                  ? 'bg-sky-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {level} ({getPairCount(level) * 2})
            </button>
          ))}
        </div>
      </div>

      {/* Live Status Counter */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-sky-50 rounded-2xl p-4 border border-sky-100 text-center">
          <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">Pairs Found</span>
          <p className="text-2xl md:text-3xl font-black text-sky-900 mt-0.5">
            {matchedPairs} / {getPairCount(difficulty)}
          </p>
        </div>
        <div className="bg-teal-50 rounded-2xl p-4 border border-teal-100 text-center">
          <span className="text-xs font-bold text-teal-700 uppercase tracking-wider">Turns Taken</span>
          <p className="text-2xl md:text-3xl font-black text-teal-900 mt-0.5">{moves}</p>
        </div>
        <div className="bg-slate-100 rounded-2xl p-4 border border-slate-200 text-center flex flex-col justify-center">
          <button
            onClick={handleUseHint}
            disabled={isCompleted}
            className="text-sm font-bold text-slate-700 hover:text-sky-700 flex items-center justify-center space-x-1"
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Show Hint</span>
          </button>
        </div>
      </div>

      {/* Game Cards Grid */}
      <div
        className={`grid gap-4 ${
          difficulty === 'easy'
            ? 'grid-cols-2 sm:grid-cols-3'
            : difficulty === 'medium'
            ? 'grid-cols-3 sm:grid-cols-4'
            : 'grid-cols-3 sm:grid-cols-6'
        }`}
      >
        {cards.map((card, idx) => (
          <button
            key={card.uid}
            onClick={() => handleCardClick(idx)}
            disabled={card.isMatched || isProcessing}
            className={`aspect-square rounded-3xl text-4xl sm:text-5xl flex flex-col items-center justify-center p-3 transition-all duration-300 transform select-none focus:outline-hidden focus:ring-4 focus:ring-sky-400 ${
              card.isFlipped || card.isMatched
                ? 'bg-gradient-to-tr from-sky-100 to-teal-50 border-2 border-teal-400 shadow-md rotate-y-180 scale-100'
                : 'bg-gradient-to-tr from-sky-700 to-teal-700 text-white shadow-lg hover:scale-105 active:scale-95 cursor-pointer'
            }`}
            aria-label={card.isFlipped || card.isMatched ? card.name : `Card ${idx + 1}`}
          >
            {card.isFlipped || card.isMatched ? (
              <div className="flex flex-col items-center justify-center text-center">
                <span>{card.emoji}</span>
                <span className="text-xs font-bold text-slate-700 mt-1 max-w-[90px] truncate">
                  {card.name}
                </span>
              </div>
            ) : (
              <span className="text-2xl font-bold opacity-80">?</span>
            )}
          </button>
        ))}
      </div>

      {/* Completion Modal / Dialog */}
      {isCompleted && (
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-3xl p-6 md:p-8 text-center space-y-4 shadow-xl animate-in zoom-in-95 duration-300">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h3 className="text-3xl font-black text-emerald-900">Brilliant Work! (बहुत बढ़िया!)</h3>
          <p className="text-lg text-emerald-800 max-w-lg mx-auto">
            You successfully matched all {getPairCount(difficulty)} cultural pairs in {moves} turns.
          </p>

          {/* AI Adaptive Feedback Card */}
          {aiRec && (
            <div className="bg-white rounded-2xl p-5 border border-emerald-200 max-w-lg mx-auto text-left shadow-xs">
              <div className="flex items-center space-x-2 text-sky-700 font-bold text-sm mb-1">
                <BrainCircuit className="w-5 h-5 text-sky-600" />
                <span>AI Adaptive Recommendation ({Math.round(aiRec.confidence * 100)}% confidence)</span>
              </div>
              <p className="text-sm md:text-base text-slate-700 leading-relaxed font-medium">
                {aiRec.reason}
              </p>
              <div className="mt-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
                Next Recommended Level: <span className="underline">{aiRec.recommendedDifficulty.toUpperCase()}</span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button
              variant="primary"
              size="elderly"
              onClick={() => {
                if (aiRec) setDifficulty(aiRec.recommendedDifficulty);
                else initGame(difficulty);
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
