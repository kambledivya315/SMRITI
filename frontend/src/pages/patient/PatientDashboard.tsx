import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Brain,
  Bell,
  LineChart,
  Mic,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Clock,
  Heart,
  TrendingUp,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { ReminderItem, AIActivityRecommendation } from '../../types';
import { Button } from '../../components/common/Button';

export const PatientDashboard: React.FC<{ onOpenVoice: () => void }> = ({ onOpenVoice }) => {
  const { currentUser } = useAuth();
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const [reminders, setReminders] = useState<ReminderItem[]>([]);
  const [recommendation, setRecommendation] = useState<AIActivityRecommendation | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const patientId = currentUser?.id || 'patient-anita-101';
  const patientName = currentUser?.name || 'Anita Devi';

  useEffect(() => {
    async function loadDashboard() {
      setLoading(false);
      const [rems, rec] = await Promise.all([
        api.getReminders(patientId),
        api.getRecommendedActivity(patientId),
      ]);
      setReminders(rems);
      setRecommendation(rec);
    }
    loadDashboard();
  }, [patientId]);

  const completedReminders = reminders.filter(r => r.status === 'completed').length;
  const nextReminder = reminders.find(r => r.status === 'pending');

  const getTimeGreeting = () => {
    const hr = new Date().getHours();
    if (hr < 12) return t('good_morning', 'Good Morning');
    if (hr < 17) return t('good_afternoon', 'Good Afternoon');
    return t('good_evening', 'Good Evening');
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      {/* 1. Welcoming Elderly Header */}
      <div className="bg-gradient-to-r from-sky-800 via-sky-700 to-teal-700 rounded-3xl p-6 sm:p-10 text-white shadow-lg space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-base sm:text-lg font-medium text-sky-100 uppercase tracking-wide">
              {getTimeGreeting()} 👋
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-1">
              {patientName}
            </h1>
            <p className="text-sky-100 text-base sm:text-lg mt-1">
              Guwahati, Assam • Kamrup Metropolitan
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenVoice}
              className="px-5 py-3.5 bg-white text-sky-900 rounded-2xl font-bold flex items-center space-x-2 shadow-md hover:bg-sky-50 transition-all text-base sm:text-lg active:scale-95"
            >
              <Mic className="w-6 h-6 text-teal-700 animate-pulse" />
              <span>{t('voice_assistant', 'Voice Assistant')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Today's Key Metrics Overview Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Cognitive Activity Score */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">
            {t('cognitive_score', 'Cognitive Activity Score')}
          </span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-4xl font-black text-sky-900">78%</span>
            <span className="text-sm font-bold text-emerald-600 flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" />
              Stable
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Calculated from recent completed exercises</p>
        </div>

        {/* Activities Completed */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">
            Activities Today
          </span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-4xl font-black text-teal-900">2</span>
            <span className="text-sm text-slate-500 font-medium">activities played</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Daily goal: 2-3 gentle activities</p>
        </div>

        {/* Reminder Status */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">
            Reminders Confirmed
          </span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-4xl font-black text-emerald-800">
              {completedReminders} / {reminders.length}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Morning medicine & hydration done</p>
        </div>

        {/* Next Reminder */}
        <div className="bg-sky-50 rounded-3xl p-6 border border-sky-200 shadow-sm">
          <span className="text-sm font-bold text-sky-800 uppercase tracking-wider flex items-center space-x-1">
            <Clock className="w-4 h-4 mr-1" />
            Next Reminder
          </span>
          <div className="mt-2">
            <span className="text-2xl font-black text-sky-950 block truncate">
              {nextReminder ? nextReminder.time : 'All Done!'}
            </span>
            <span className="text-xs font-semibold text-sky-800 block truncate mt-1">
              {nextReminder ? nextReminder.title : 'No pending reminders'}
            </span>
          </div>
        </div>
      </div>

      {/* 3. AI Recommended Activity Box */}
      {recommendation && (
        <div className="bg-gradient-to-tr from-teal-50 to-sky-50 rounded-3xl p-6 sm:p-8 border-2 border-teal-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-teal-800 font-extrabold text-sm uppercase tracking-wider">
            <Sparkles className="w-5 h-5 text-teal-600 animate-pulse" />
            <span>{t('recommended_activity', "Today's Recommended Activity")}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 capitalize">
                {recommendation.game.replace('_', ' ')} — Level{' '}
                {recommendation.difficulty.toUpperCase()}
              </h3>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
                {recommendation.reason}
              </p>
            </div>

            <Button
              size="elderly"
              variant="secondary"
              onClick={() => navigate(`/patient/games?game=${recommendation.game}`)}
              icon={<ArrowRight className="w-6 h-6" />}
              className="shrink-0 text-xl font-extrabold px-8"
            >
              Start Activity
            </Button>
          </div>
        </div>
      )}

      {/* 4. Four Big Elderly Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Card 1: Play Cognitive Game */}
        <Link
          to="/patient/games"
          className="group p-8 rounded-3xl bg-white border-2 border-slate-200 hover:border-sky-500 shadow-md hover:shadow-xl transition-all duration-200 flex items-start space-x-6 transform hover:-translate-y-1"
        >
          <div className="w-20 h-20 bg-sky-100 text-sky-700 rounded-3xl flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform">
            🧠
          </div>
          <div className="space-y-2 flex-1">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 group-hover:text-sky-700 transition-colors">
              Play Cognitive Game
            </h3>
            <p className="text-base sm:text-lg text-slate-600 font-medium">
              5 engaging games with North Eastern cultural symbols to stimulate memory and focus.
            </p>
          </div>
        </Link>

        {/* Card 2: My Reminders */}
        <Link
          to="/patient/reminders"
          className="group p-8 rounded-3xl bg-white border-2 border-slate-200 hover:border-teal-500 shadow-md hover:shadow-xl transition-all duration-200 flex items-start space-x-6 transform hover:-translate-y-1"
        >
          <div className="w-20 h-20 bg-teal-100 text-teal-700 rounded-3xl flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform">
            💊
          </div>
          <div className="space-y-2 flex-1">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 group-hover:text-teal-700 transition-colors">
              My Reminders & Meds
            </h3>
            <p className="text-base sm:text-lg text-slate-600 font-medium">
              Check daily medicine times, hydration, and doctor visits with one-tap confirmation.
            </p>
          </div>
        </Link>

        {/* Card 3: My Progress */}
        <Link
          to="/patient/progress"
          className="group p-8 rounded-3xl bg-white border-2 border-slate-200 hover:border-indigo-500 shadow-md hover:shadow-xl transition-all duration-200 flex items-start space-x-6 transform hover:-translate-y-1"
        >
          <div className="w-20 h-20 bg-indigo-100 text-indigo-700 rounded-3xl flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform">
            📊
          </div>
          <div className="space-y-2 flex-1">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 group-hover:text-indigo-700 transition-colors">
              My Progress
            </h3>
            <p className="text-base sm:text-lg text-slate-600 font-medium">
              View your daily engagement scores, accuracy trends, and healthy habits.
            </p>
          </div>
        </Link>

        {/* Card 4: Voice Assistant */}
        <button
          onClick={onOpenVoice}
          className="group p-8 rounded-3xl bg-white border-2 border-slate-200 hover:border-emerald-500 shadow-md hover:shadow-xl transition-all duration-200 flex items-start space-x-6 text-left transform hover:-translate-y-1"
        >
          <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-3xl flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform">
            🗣️
          </div>
          <div className="space-y-2 flex-1">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
              Voice Assistant
            </h3>
            <p className="text-base sm:text-lg text-slate-600 font-medium">
              Speak naturally to start activities, hear your medicine list, or ask for guidance.
            </p>
          </div>
        </button>
      </div>
    </div>
  );
};
