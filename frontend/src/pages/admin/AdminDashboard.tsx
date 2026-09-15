import React, { useState, useEffect } from 'react';
import { Shield, Users, Gamepad2, Activity, Server, Database, CheckCircle2 } from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/common/Badge';
import { api } from '../../services/api';

export const AdminDashboard: React.FC = () => {
  const [isBackendHealthy, setIsBackendHealthy] = useState<boolean>(true);

  useEffect(() => {
    async function check() {
      const ok = await api.checkHealth();
      setIsBackendHealthy(ok);
    }
    check();
  }, []);

  const users = [
    { id: '1', name: 'Anita Devi', role: 'Patient', state: 'Assam', active: 'Today' },
    { id: '2', name: 'Rajesh Sharma', role: 'Caregiver', state: 'Assam', active: 'Today' },
    { id: '3', name: 'Dr. Priya Baruah', role: 'Healthcare Worker', state: 'Assam', active: 'Today' },
    { id: '4', name: 'Biren Gogoi', role: 'Patient', state: 'Assam', active: '3 days ago' },
    { id: '5', name: 'Mary Lyngdoh', role: 'Patient', state: 'Meghalaya', active: 'Yesterday' },
    { id: '6', name: 'Subhash Debbarma', role: 'Patient', state: 'Tripura', active: 'Today' },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
          SMRITI Platform Administration
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mt-1">
          Regional System & Telemetry Analytics
        </h1>
        <p className="text-slate-600 text-base mt-1">
          North Eastern Region Administrative Oversight • Ministry of Development of North Eastern Region (MDoNER)
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Registered Users"
          value="64"
          subtitle="4 Demo profiles loaded"
          icon={<Users className="w-6 h-6" />}
        />
        <StatCard
          title="Active Elders"
          value="48"
          subtitle="Playing at least 2x/week"
          trend="75% Retention"
          trendType="positive"
          icon={<Activity className="w-6 h-6" />}
        />
        <StatCard
          title="Cognitive Sessions"
          value="312"
          subtitle="Logged across 5 games"
          icon={<Gamepad2 className="w-6 h-6" />}
        />
        <StatCard
          title="PWA Offline Syncs"
          value="89"
          subtitle="Zero data loss in hill terrain"
          trend="100% Synced"
          trendType="positive"
          icon={<Database className="w-6 h-6" />}
        />
      </div>

      {/* System Service Health Status */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <Server className="w-5 h-5 text-sky-700" />
          <span>Microservices Operational Status</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-900">Node.js Express Backend</p>
              <p className="text-xs text-slate-500">Port 5000 • REST Endpoints</p>
            </div>
            <Badge variant={isBackendHealthy ? 'success' : 'warning'}>
              {isBackendHealthy ? 'Online' : 'Demo Fallback'}
            </Badge>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-900">Python AI FastAPI</p>
              <p className="text-xs text-slate-500">Port 8000 • Scikit-learn</p>
            </div>
            <Badge variant="success">Adaptive Ready</Badge>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-900">IndexedDB Offline Sync</p>
              <p className="text-xs text-slate-500">Service Worker Active</p>
            </div>
            <Badge variant="success">Active PWA</Badge>
          </div>
        </div>
      </div>

      {/* Users Directory */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-xl font-bold text-slate-900">User Directory & Role Permissions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-xs">
                <th className="p-3">User</th>
                <th className="p-3">Role</th>
                <th className="p-3">State</th>
                <th className="p-3">Last Active</th>
                <th className="p-3">Permission Scope</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">{u.name}</td>
                  <td className="p-3">
                    <span className="font-semibold text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3 text-slate-600">{u.state}</td>
                  <td className="p-3 text-slate-500 text-xs">{u.active}</td>
                  <td className="p-3 text-xs text-teal-700 font-bold">
                    {u.role === 'Patient'
                      ? 'Personal records only'
                      : u.role === 'Caregiver'
                      ? 'Linked relatives only'
                      : u.role === 'Healthcare Worker'
                      ? 'Assigned district only'
                      : 'Full platform admin'}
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
