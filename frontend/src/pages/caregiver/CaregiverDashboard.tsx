import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Search,
  Filter,
  AlertTriangle,
  CheckCircle,
  Activity,
  ArrowRight,
  TrendingUp,
  Clock,
} from 'lucide-react';
import { api } from '../../services/api';
import { PatientInfo, CaregiverAlertItem } from '../../types';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/common/Badge';

export const CaregiverDashboard: React.FC = () => {
  const [patients, setPatients] = useState<PatientInfo[]>([]);
  const [alerts, setAlerts] = useState<CaregiverAlertItem[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const caregiverId = 'caregiver-rajesh-201';

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const [pts, alts] = await Promise.all([
        api.getPatients({ caregiverId, status: filterStatus, search: searchQuery }),
        api.getAlerts(caregiverId),
      ]);
      setPatients(pts);
      setAlerts(alts);
      setLoading(false);
    }
    loadData();
  }, [filterStatus, searchQuery]);

  const activeCount = patients.filter(p => p.currentStatus === 'active').length;
  const unreadAlerts = alerts.filter(a => !a.read).length;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-sm font-bold text-teal-700 uppercase tracking-wider">
            Family & Caregiver Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mt-1">
            Caregiver Monitoring Dashboard
          </h1>
          <p className="text-slate-600 text-base mt-1">
            Monitoring cognitive activity, daily reminders, and supportive check-ins across North Eastern households.
          </p>
        </div>
      </div>

      {/* Top Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Monitored Patients"
          value={patients.length}
          subtitle="Family members linked"
          icon={<Users className="w-6 h-6" />}
        />
        <StatCard
          title="Active Today"
          value={activeCount}
          subtitle="Completed sessions today"
          trend="Healthy Engagement"
          trendType="positive"
          icon={<Activity className="w-6 h-6" />}
        />
        <StatCard
          title="Reminders Confirmed"
          value="88%"
          subtitle="Medicine & water adherence"
          icon={<CheckCircle className="w-6 h-6" />}
        />
        <StatCard
          title="Attention Alerts"
          value={unreadAlerts}
          subtitle="Gentle check-in suggestions"
          trend={unreadAlerts > 0 ? 'Review Needed' : 'All Clear'}
          trendType={unreadAlerts > 0 ? 'attention' : 'positive'}
          icon={<AlertTriangle className="w-6 h-6" />}
        />
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patient name or district..."
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-sky-500 text-base"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">
            Status:
          </span>
          {[
            { id: 'all', label: 'All (4)' },
            { id: 'active', label: 'Active (2)' },
            { id: 'low_activity', label: 'Low Activity (1)' },
            { id: 'attention_recommended', label: 'Attention Alert (1)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterStatus(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                filterStatus === tab.id
                  ? 'bg-sky-700 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Patient Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {patients.map((patient) => {
          const statusBadge =
            patient.currentStatus === 'active' ? (
              <Badge variant="success">Active Today</Badge>
            ) : patient.currentStatus === 'low_activity' ? (
              <Badge variant="warning">Low Activity</Badge>
            ) : (
              <Badge variant="danger">Attention Recommended</Badge>
            );

          return (
            <div
              key={patient.id}
              onClick={() => navigate(`/caregiver/patient/${patient.id}`)}
              className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 hover:border-sky-500 shadow-sm hover:shadow-xl transition-all cursor-pointer space-y-6 group"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-sky-50 border border-sky-200 text-sky-800 rounded-2xl flex items-center justify-center text-3xl shadow-inner group-hover:scale-105 transition-transform">
                    {patient.gender === 'Female' ? '👵' : '👴'}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 group-hover:text-sky-700 transition-colors">
                      {patient.name}
                    </h3>
                    <p className="text-sm text-slate-500">
                      Age {patient.age} • {patient.location}, {patient.state}
                    </p>
                  </div>
                </div>

                {statusBadge}
              </div>

              {/* Cognitive Baseline Metrics */}
              <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase">Memory</span>
                  <p className="text-xl font-black text-sky-900 mt-0.5">
                    {patient.cognitiveBaseline.memoryScore}%
                  </p>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase">Attention</span>
                  <p className="text-xl font-black text-teal-900 mt-0.5">
                    {patient.cognitiveBaseline.attentionScore}%
                  </p>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase">Overall</span>
                  <p className="text-xl font-black text-indigo-900 mt-0.5">
                    {patient.cognitiveBaseline.overallScore}%
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-sm">
                <span className="text-slate-500 flex items-center space-x-1">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>Last Active: Today</span>
                </span>
                <span className="font-bold text-sky-700 flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                  <span>View Analytics</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
