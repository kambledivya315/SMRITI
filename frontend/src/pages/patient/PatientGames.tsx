import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { GameType, GameTelemetry, AIDifficultyRecommendation } from '../../types';
import { MemoryMatch } from '../../games/MemoryMatch';
import { ObjectMemory } from '../../games/ObjectMemory';
import { PatternRecognition } from '../../games/PatternRecognition';
import { AttentionGame } from '../../games/AttentionGame';
import { RoutineRecall } from '../../games/RoutineRecall';
import { api } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { ArrowLeft, Brain, Sparkles } from 'lucide-react';
import { Button } from '../../components/common/Button';

export const PatientGames: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [activeGame, setActiveGame] = useState<GameType | null>(null);

  useEffect(() => {
    const gameParam = searchParams.get('game') as GameType;
    if (
      gameParam &&
      [
        'memory_match',
        'object_memory',
        'pattern_recognition',
        'attention_game',
        'routine_recall',
      ].includes(gameParam)
    ) {
      setActiveGame(gameParam);
    }
  }, [searchParams]);

  const handleGameComplete = async (telemetry: GameTelemetry): Promise<AIDifficultyRecommendation | null> => {
    const patientId = currentUser?.id || 'patient-anita-101';
    const result = await api.recordGameSession({
      ...telemetry,
      patientId,
    });
    return result.aiRecommendation;
  };

  const handleExitGame = () => {
    setActiveGame(null);
    navigate('/patient/games');
  };

  // If a game is active, render that playable game
  if (activeGame === 'memory_match') {
    return (
      <div className="py-6">
        <div className="max-w-4xl mx-auto px-4 mb-4">
          <button
            onClick={handleExitGame}
            className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 font-bold text-lg"
          >
            <ArrowLeft className="w-6 h-6" />
            <span>Back to Game List</span>
          </button>
        </div>
        <MemoryMatch onGameComplete={handleGameComplete} onExit={handleExitGame} />
      </div>
    );
  }

  if (activeGame === 'object_memory') {
    return (
      <div className="py-6">
        <div className="max-w-4xl mx-auto px-4 mb-4">
          <button
            onClick={handleExitGame}
            className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 font-bold text-lg"
          >
            <ArrowLeft className="w-6 h-6" />
            <span>Back to Game List</span>
          </button>
        </div>
        <ObjectMemory onGameComplete={handleGameComplete} onExit={handleExitGame} />
      </div>
    );
  }

  if (activeGame === 'pattern_recognition') {
    return (
      <div className="py-6">
        <div className="max-w-4xl mx-auto px-4 mb-4">
          <button
            onClick={handleExitGame}
            className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 font-bold text-lg"
          >
            <ArrowLeft className="w-6 h-6" />
            <span>Back to Game List</span>
          </button>
        </div>
        <PatternRecognition onGameComplete={handleGameComplete} onExit={handleExitGame} />
      </div>
    );
  }

  if (activeGame === 'attention_game') {
    return (
      <div className="py-6">
        <div className="max-w-4xl mx-auto px-4 mb-4">
          <button
            onClick={handleExitGame}
            className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 font-bold text-lg"
          >
            <ArrowLeft className="w-6 h-6" />
            <span>Back to Game List</span>
          </button>
        </div>
        <AttentionGame onGameComplete={handleGameComplete} onExit={handleExitGame} />
      </div>
    );
  }

  if (activeGame === 'routine_recall') {
    return (
      <div className="py-6">
        <div className="max-w-4xl mx-auto px-4 mb-4">
          <button
            onClick={handleExitGame}
            className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 font-bold text-lg"
          >
            <ArrowLeft className="w-6 h-6" />
            <span>Back to Game List</span>
          </button>
        </div>
        <RoutineRecall onGameComplete={handleGameComplete} onExit={handleExitGame} />
      </div>
    );
  }

  // Games Directory Overview
  const gamesList: {
    type: GameType;
    title: string;
    titleHi: string;
    domain: string;
    emoji: string;
    description: string;
  }[] = [
    {
      type: 'memory_match',
      title: 'Memory Match',
      titleHi: 'स्मृति मिलान',
      domain: 'Visual Memory',
      emoji: '🎴',
      description: 'Flip and match pairs of North Eastern cultural symbols like Bihu drums, tea leaves, and hornbills.',
    },
    {
      type: 'object_memory',
      title: 'Object Memory',
      titleHi: 'वस्तु स्मरण',
      domain: 'Delayed Recall',
      emoji: '🏺',
      description: 'Observe everyday household items for a few seconds, then identify them when hidden.',
    },
    {
      type: 'pattern_recognition',
      title: 'Pattern Recognition',
      titleHi: 'पैटर्न पहचान',
      domain: 'Logical Thinking',
      emoji: '🧩',
      description: 'Complete visual rhythm sequences and color progressions.',
    },
    {
      type: 'attention_game',
      title: 'Attention Game',
      titleHi: 'एकाग्रता खेल',
      domain: 'Focused Attention',
      emoji: '🔍',
      description: 'Locate the single different object hidden among similar distractors.',
    },
    {
      type: 'routine_recall',
      title: 'Daily Routine Recall',
      titleHi: 'दिनचर्या स्मरण',
      domain: 'Sequence & Orientation',
      emoji: '📅',
      description: 'Reconstruct a healthy daily routine in chronological order from morning to afternoon.',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-sky-700 font-bold text-sm uppercase tracking-wider">
          <Brain className="w-5 h-5" />
          <span>Cognitive Stimulation Portal</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
          Cognitive Activities (संज्ञानात्मक खेल)
        </h1>
        <p className="text-lg text-slate-600">
          Select any activity to exercise your memory, attention, and visual pattern recognition at your own comfortable pace.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {gamesList.map((g) => (
          <div
            key={g.type}
            className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 hover:border-sky-500 shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col justify-between space-y-6 group"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <span className="text-5xl group-hover:scale-110 transition-transform">{g.emoji}</span>
                <span className="px-3 py-1 bg-sky-50 text-sky-800 rounded-full text-xs font-bold uppercase tracking-wide border border-sky-100">
                  {g.domain}
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 group-hover:text-sky-700 transition-colors">
                {g.title}
              </h3>
              <p className="text-xs text-slate-400 font-bold">{g.titleHi}</p>
              <p className="text-slate-600 text-base leading-relaxed">{g.description}</p>
            </div>

            <Button
              size="elderly"
              variant="primary"
              onClick={() => setActiveGame(g.type)}
              className="w-full text-xl shadow-md"
            >
              Play {g.title}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};
