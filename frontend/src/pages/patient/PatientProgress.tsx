import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { api } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { LineChart as ChartIcon, Award, Sparkles, TrendingUp, ShieldCheck } from 'lucide-react';

export const PatientProgress: React.FC = () => {
  const { currentUser } = useAuth();
  const patientId = currentUser?.id || 'patient-anita-101';

  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProgress() {
      const data = await api.getPatientProgress(patientId);
      setAnalytics(data);
      setLoading(false);
    }
    loadProgress();
  }, [patientId]);

  if (loading || !analytics) {
    return (
      <div className="max-w-5xl mx-auto p-8 text-center text-slate-500 text-xl">
        Loading cognitive activity progress...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center space-x-2 text-indigo-700 font-bold text-sm uppercase tracking-wider">
          <ChartIcon className="w-5 h-5" />
          <span>Cognitive Engagement Trends</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mt-1">
          My Activity & Progress (मेरी प्रगति)
        </h1>
        <p className="text-base sm:text-lg text-slate-600 mt-1">
          Longitudinal engagement trends based on your games and memory sessions.
        </p>
      </div>

      {/* Highlights summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">
            Overall Engagement Score
          </span>
          <div className="text-4xl font-black text-sky-900 mt-2">
            {analytics.summary.overallScore}%
          </div>
          <p className="text-xs text-emerald-600 font-bold mt-2 flex items-center">
            <TrendingUp className="w-4 h-4 mr-1" />
            Stable and active participation
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">
            Total Activities Logged
          </span>
          <div className="text-4xl font-black text-teal-900 mt-2">
            {analytics.summary.totalGamesPlayed}
          </div>
          <p className="text-xs text-slate-500 mt-2">Across 5 cognitive game domains</p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">
            Active Days This Month
          </span>
          <div className="text-4xl font-black text-indigo-900 mt-2">14 Days</div>
          <p className="text-xs text-slate-500 mt-2">Excellent daily consistency</p>
        </div>
      </div>

      {/* Chart 1: Daily Performance Line Chart */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xl sm:text-2xl font-black text-slate-900">
            Daily Activity Score Trend (दैनिक प्रगति)
          </h3>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Past 7 Days
          </span>
        </div>
        <p className="text-sm text-slate-500">
          Tracks your average activity score across days. Higher score reflects high accuracy and steady pace.
        </p>

        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={analytics.dailyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 13, fontWeight: 600 }} />
              <YAxis domain={[50, 100]} stroke="#64748b" tick={{ fontSize: 13 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderRadius: '1rem',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                }}
              />
              <Line
                type="monotone"
                dataKey="score"
                name="Score (%)"
                stroke="#0284c7"
                strokeWidth={4}
                dot={{ r: 6, fill: '#0284c7', strokeWidth: 2, stroke: '#ffffff' }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Game-wise Distribution Bar Chart */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-xl sm:text-2xl font-black text-slate-900">
          Domain Breakdown (गतिविधि अनुसार प्रदर्शन)
        </h3>
        <p className="text-sm text-slate-500">
          Average accuracy score by activity type.
        </p>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analytics.gameBreakdown}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 11, fontWeight: 600 }} />
              <YAxis domain={[0, 100]} stroke="#64748b" tick={{ fontSize: 13 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderRadius: '1rem',
                  border: '1px solid #e2e8f0',
                }}
              />
              <Bar dataKey="avgScore" name="Avg Score (%)" fill="#0d9488" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Supportive non-diagnostic note */}
      <div className="p-5 rounded-2xl bg-sky-50 border border-sky-200 flex items-start space-x-3 text-sky-900 text-sm">
        <ShieldCheck className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
        <p>
          These charts reflect cognitive engagement and daily practice consistency. SMRITI does not
          provide diagnostic determinations; discuss these trends with your family or healthcare provider for supportive care.
        </p>
      </div>
    </div>
  );
};
