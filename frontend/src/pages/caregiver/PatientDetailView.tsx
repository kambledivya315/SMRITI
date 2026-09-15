import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  LineChart as ChartIcon,
  TrendingUp,
  AlertTriangle,
  Bell,
  Clock,
  CheckCircle2,
  Brain,
  FileText,
} from 'lucide-react';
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
import { PatientInfo, ReminderItem, CaregiverAlertItem } from '../../types';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';

export const PatientDetailView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [patient, setPatient] = useState<PatientInfo | null>(null);
  const [analytics, setAnalytics] = useState<any>(null);
  const [reminders, setReminders] = useState<ReminderItem[]>([]);
  const [alerts, setAlerts] = useState<CaregiverAlertItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      if (!id) return;
      setLoading(true);
      const [pt, prog, rems, alts] = await Promise.all([
        api.getPatientById(id),
        api.getPatientProgress(id),
        api.getReminders(id),
        api.getAlerts('caregiver-rajesh-201'),
      ]);
      setPatient(pt);
      setAnalytics(prog);
      setReminders(rems);
      setAlerts(alts.filter(a => a.patientId === id));
      setLoading(false);
    }
    loadData();
  }, [id]);

  if (loading || !patient || !analytics) {
    return (
      <div className="max-w-5xl mx-auto p-12 text-center text-slate-500 text-xl font-medium">
        Loading patient profile & cognitive records...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Back Button */}
      <button
        onClick={() => navigate('/caregiver/dashboard')}
        className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 font-bold text-base"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Patient Roster</span>
      </button>

      {/* Patient Profile Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center space-x-5">
          <div className="w-20 h-20 bg-sky-50 border border-sky-200 text-sky-800 rounded-3xl flex items-center justify-center text-4xl shadow-inner">
            {patient.gender === 'Female' ? '👵' : '👴'}
          </div>
          <div className="space-y-1">
            <div className="flex items-center space-x-3">
              <h1 className="text-3xl font-black text-slate-900">{patient.name}</h1>
              <Badge
                variant={
                  patient.currentStatus === 'active'
                    ? 'success'
                    : patient.currentStatus === 'low_activity'
                    ? 'warning'
                    : 'danger'
                }
              >
                {patient.currentStatus.replace('_', ' ').toUpperCase()}
              </Badge>
            </div>
            <p className="text-slate-500 text-base">
              Age {patient.age} • {patient.location}, {patient.state}
            </p>
            <p className="text-xs text-slate-600 font-semibold">
              Emergency Contact: {patient.emergencyContact.name} ({patient.emergencyContact.phone})
            </p>
          </div>
        </div>

        <div className="flex space-x-3">
          <Button
            variant="outline"
            size="md"
            onClick={() => navigate('/caregiver/reports')}
            icon={<FileText className="w-4 h-4" />}
          >
            Generate Report
          </Button>
        </div>
      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Line Chart */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-900">Cognitive Engagement Trend</h3>
            <span className="text-xs font-bold text-slate-400 uppercase">Recent Days</span>
          </div>
          <p className="text-xs text-slate-500">
            Daily average performance score (accuracy + latency).
          </p>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.dailyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 12 }} />
                <YAxis domain={[50, 100]} stroke="#64748b" tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#0284c7"
                  strokeWidth={3}
                  dot={{ r: 5, fill: '#0284c7' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Domain Distribution Bar Chart */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-900">Cognitive Domain Strengths</h3>
            <span className="text-xs font-bold text-slate-400 uppercase">Domain Breakdown</span>
          </div>
          <p className="text-xs text-slate-500">
            Comparing memory, pattern synthesis, and focused attention scores.
          </p>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.gameBreakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 100]} stroke="#64748b" tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="avgScore" fill="#0d9488" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Reminders & Alerts Dual Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reminders History */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
            <Bell className="w-5 h-5 text-sky-700" />
            <span>Today's Reminder Status</span>
          </h3>

          <div className="space-y-3">
            {reminders.map((rem) => (
              <div
                key={rem.id}
                className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200"
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900">{rem.time}</span>
                    <span className="text-xs uppercase font-bold text-slate-500 bg-white px-2 py-0.5 rounded-full border">
                      {rem.type}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-700 mt-0.5">{rem.title}</p>
                </div>

                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    rem.status === 'completed'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {rem.status === 'completed' ? 'Confirmed' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Caregiver Alerts Log */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <span>Supportive Notifications</span>
          </h3>

          <div className="space-y-3">
            {alerts.map((alt) => (
              <div
                key={alt.id}
                className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm">{alt.title}</h4>
                  <span className="text-[11px] font-semibold text-slate-400">
                    {new Date(alt.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{alt.message}</p>
              </div>
            ))}

            {alerts.length === 0 && (
              <div className="p-8 text-center text-slate-500 text-sm">
                No active attention alerts for this patient.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
