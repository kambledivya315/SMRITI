import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HeartPulse,
  Users,
  Activity,
  AlertTriangle,
  ArrowRight,
  FileText,
  MapPin,
  CheckCircle,
} from 'lucide-react';
import { api } from '../../services/api';
import { PatientInfo } from '../../types';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';

export const HealthcareDashboard: React.FC = () => {
  const [patients, setPatients] = useState<PatientInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      const data = await api.getPatients();
      setPatients(data);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-800 to-sky-900 rounded-3xl p-6 sm:p-10 text-white shadow-lg space-y-2">
        <span className="text-xs font-bold text-teal-300 uppercase tracking-widest">
          Community Health Center Portal • Kamrup District, Assam
        </span>
        <h1 className="text-3xl sm:text-4xl font-black">
          Assigned Patients Tele-Health Roster
        </h1>
        <p className="text-teal-100 text-base max-w-3xl">
          Officer Dr. Priya Baruah • Overseeing community cognitive engagement, early pattern changes, and medication adherence.
        </p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard
          title="Assigned Community Elders"
          value={patients.length}
          subtitle="Registered in Kamrup & Jorhat blocks"
          icon={<Users className="w-6 h-6" />}
        />
        <StatCard
          title="Average Cognitive Index"
          value="74%"
          subtitle="Longitudinal cohort score"
          trend="Stable Cadence"
          trendType="positive"
          icon={<HeartPulse className="w-6 h-6" />}
        />
        <StatCard
          title="Sub-Centre Check-ins Scheduled"
          value="3 This Week"
          subtitle="Community tele-health visits"
          icon={<Activity className="w-6 h-6" />}
        />
      </div>

      {/* Assigned Patient Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-black text-slate-900">Patient Cohort Overview</h3>
          <Button
            variant="outline"
            size="md"
            onClick={() => navigate('/caregiver/reports')}
            icon={<FileText className="w-4 h-4" />}
          >
            Export Cohort Report
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-xs tracking-wider">
                <th className="p-4">Patient Name</th>
                <th className="p-4">Location</th>
                <th className="p-4">Cognitive Baseline</th>
                <th className="p-4">Current Status</th>
                <th className="p-4">Last Telemetry</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {patients.map((p) => (
                <tr key={p.id} className="hover:bg-sky-50/50 transition-colors">
                  <td className="p-4">
                    <span className="font-extrabold text-slate-900 text-base block">{p.name}</span>
                    <span className="text-xs text-slate-500">Age: {p.age} • {p.gender}</span>
                  </td>
                  <td className="p-4">
                    <span className="font-medium text-slate-700">{p.location}</span>
                    <span className="text-xs text-slate-400 block">{p.state}</span>
                  </td>
                  <td className="p-4">
                    <span className="font-bold text-sky-800 text-base">
                      {p.cognitiveBaseline.overallScore}%
                    </span>
                    <span className="text-xs text-slate-500 block">
                      Mem: {p.cognitiveBaseline.memoryScore}% | Attn: {p.cognitiveBaseline.attentionScore}%
                    </span>
                  </td>
                  <td className="p-4">
                    <Badge
                      variant={
                        p.currentStatus === 'active'
                          ? 'success'
                          : p.currentStatus === 'low_activity'
                          ? 'warning'
                          : 'danger'
                      }
                    >
                      {p.currentStatus.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </td>
                  <td className="p-4 text-xs text-slate-500">
                    {new Date(p.lastActive).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => navigate(`/caregiver/patient/${p.id}`)}
                      className="px-4 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-xl font-bold text-xs shadow-xs"
                    >
                      View Record
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
