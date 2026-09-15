import React, { useState, useEffect } from 'react';
import { GameDifficulty, GameTelemetry, AIDifficultyRecommendation } from '../types';
import { GameEngine } from './GameEngine';
import { CheckCircle2, RotateCcw, BrainCircuit, HelpCircle } from 'lucide-react';
import { Button } from '../components/common/Button';

interface PatternQuestion {
  sequence: string[];
  options: string[];
  correctAnswer: string;
  explanation: string;
}

const EASY_PATTERNS: PatternQuestion[] = [
  {
    sequence: ['🔵', '🔴', '🔵', '🔴'],
    options: ['🔵', '🔴', '🟢', '🟡'],
    correctAnswer: '🔵',
    explanation: 'Alternating blue and red circles: 🔵 then 🔴, so next is 🔵.',
  },
  {
    sequence: ['⭐', '🌙', '⭐', '🌙'],
    options: ['⭐', '🌙', '☀️', '☁️'],
    correctAnswer: '⭐',
    explanation: 'Alternating star and moon: next is ⭐.',
  },
  {
    sequence: ['🌸', '🍃', '🌸', '🍃'],
    options: ['🌸', '🍃', '🍁', '🌺'],
    correctAnswer: '🌸',
    explanation: 'Flower, leaf, flower, leaf: next is 🌸.',
  },
];

const MEDIUM_PATTERNS: PatternQuestion[] = [
  {
    sequence: ['🔺', '🔺', '🟩', '🔺', '🔺'],
    options: ['🔺', '🟩', '🔵', '⭐'],
    correctAnswer: '🟩',
    explanation: 'Two triangles, then one square: next is 🟩.',
  },
  {
    sequence: ['🍎', '🍌', '🍇', '🍎', '🍌'],
    options: ['🍇', '🍎', '🍓', '🍊'],
    correctAnswer: '🍇',
    explanation: 'A-B-C repeating sequence: Apple, Banana, Grapes.',
  },
  {
    sequence: ['🥁', '🎻', '🥁', '🎻'],
    options: ['🥁', '🎻', '🪈', '🎷'],
    correctAnswer: '🥁',
    explanation: 'Bihu Drum, Manipuri Pena string alternating: next is 🥁.',
  },
];

const HARD_PATTERNS: PatternQuestion[] = [
  {
    sequence: ['1️⃣', '2️⃣', '4️⃣', '7️⃣'], // +1, +2, +3, +4 -> 11
    options: ['1️⃣1️⃣', '9️⃣', '8️⃣', '1️⃣0️⃣'],
    correctAnswer: '1️⃣1️⃣',
    explanation: 'Increasing increment pattern: (+1, +2, +3, next is +4 = 11).',
  },
  {
    sequence: ['🟢', '🟡', '🟡', '🟢', '🟡', '🟡'],
    options: ['🟢', '🟡', '🔴', '🟣'],
    correctAnswer: '🟢',
    explanation: 'Pattern of 1 Green followed by 2 Yellows: next is 🟢.',
  },
];

interface PatternRecognitionProps {
  initialDifficulty?: GameDifficulty;
  onGameComplete: (result: GameTelemetry) => Promise<AIDifficultyRecommendation | null>;
  onExit: () => void;
}

export const PatternRecognition: React.FC<PatternRecognitionProps> = ({
  initialDifficulty = 'easy',
  onGameComplete,
  onExit,
}) => {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(initialDifficulty);
  const [questions, setQuestions] = useState<PatternQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [startTime, setStartTime] = useState(Date.now());
  const [aiRec, setAiRec] = useState<AIDifficultyRecommendation | null>(null);

  const initGame = (diff: GameDifficulty) => {
    const pool =
      diff === 'easy' ? EASY_PATTERNS : diff === 'medium' ? MEDIUM_PATTERNS : HARD_PATTERNS;
    setQuestions([...pool].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setCorrectCount(0);
    setTotalAttempts(0);
    setSelectedOption(null);
    setIsCompleted(false);
    setAiRec(null);
    setStartTime(Date.now());
  };

  useEffect(() => {
    initGame(difficulty);
  }, [difficulty]);

  const handleOptionClick = (option: string) => {
    if (selectedOption !== null || isCompleted) return;

    setSelectedOption(option);
    setTotalAttempts(prev => prev + 1);

    const isCorrect = option === questions[currentIndex].correctAnswer;
    if (isCorrect) setCorrectCount(prev => prev + 1);

    setTimeout(() => {
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(prev => prev + 1);
        setSelectedOption(null);
      } else {
        finishGame(correctCount + (isCorrect ? 1 : 0), totalAttempts + 1);
      }
    }, 1200);
  };

  const finishGame = async (finalCorrect: number, finalAttempts: number) => {
    setIsCompleted(true);
    const telemetry = GameEngine.finalizeGame({
      gameType: 'pattern_recognition',
      difficulty,
      startTime,
      endTime: Date.now(),
      totalAttempts: finalAttempts,
      correctAnswers: finalCorrect,
      totalQuestions: questions.length,
      hintsUsed: 0,
    });

    const rec = await onGameComplete(telemetry);
    if (rec) setAiRec(rec);
  };

  const currentQ = questions[currentIndex];

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-3xl">🧩</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Pattern Recognition (पैटर्न पहचान)
            </h2>
          </div>
          <p className="text-base text-slate-500 mt-1">
            Analyze the sequence and choose what comes next.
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

      {!isCompleted && currentQ && (
        <div className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200 shadow-sm space-y-8">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-sm font-bold text-slate-500 border-b border-slate-100 pb-3">
            <span>
              Question {currentIndex + 1} of {questions.length}
            </span>
            <span className="text-sky-700">Correct: {correctCount}</span>
          </div>

          {/* Sequence Display */}
          <div className="text-center space-y-4">
            <h3 className="text-xl md:text-2xl font-bold text-slate-800">
              What comes next in this pattern?
            </h3>

            <div className="flex items-center justify-center space-x-3 sm:space-x-5 py-6 bg-sky-50/50 rounded-3xl border border-sky-100">
              {currentQ.sequence.map((item, idx) => (
                <div
                  key={idx}
                  className="w-14 h-14 sm:w-20 sm:h-20 bg-white rounded-2xl border-2 border-slate-200 shadow-sm flex items-center justify-center text-3xl sm:text-5xl transform hover:scale-105 transition-transform"
                >
                  {item}
                </div>
              ))}

              <div className="w-14 h-14 sm:w-20 sm:h-20 bg-teal-100 border-2 border-dashed border-teal-500 rounded-2xl flex items-center justify-center text-teal-800 font-black text-2xl sm:text-4xl animate-pulse">
                ?
              </div>
            </div>
          </div>

          {/* Options Grid */}
          <div className="space-y-3">
            <p className="text-center text-base font-semibold text-slate-600">Choose the correct answer:</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {currentQ.options.map((option, idx) => {
                const isSelected = selectedOption === option;
                const isCorrect = option === currentQ.correctAnswer;
                let btnStyle = 'bg-white border-2 border-slate-200 hover:border-sky-400 text-slate-800';

                if (selectedOption !== null) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-100 border-2 border-emerald-500 text-emerald-900 ring-4 ring-emerald-200';
                  } else if (isSelected) {
                    btnStyle = 'bg-rose-100 border-2 border-rose-500 text-rose-900';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(option)}
                    disabled={selectedOption !== null}
                    className={`aspect-square rounded-3xl text-4xl sm:text-5xl flex items-center justify-center shadow-sm transition-all transform active:scale-95 cursor-pointer ${btnStyle}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Completion Modal */}
      {isCompleted && (
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-3xl p-6 md:p-8 text-center space-y-5 shadow-xl animate-in zoom-in-95 duration-300">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h3 className="text-3xl font-black text-emerald-900">Pattern Completed!</h3>
          <p className="text-lg text-emerald-800">
            You solved {correctCount} out of {questions.length} patterns accurately.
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
