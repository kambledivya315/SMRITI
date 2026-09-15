import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Brain,
  Bell,
  LineChart,
  Mic,
  User,
  Users,
  AlertTriangle,
  FileText,
  Shield,
  Gamepad2,
  Activity,
  HeartPulse,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

export const Sidebar: React.FC<{ onOpenVoice: () => void }> = ({ onOpenVoice }) => {
  const { currentRole } = useAuth();
  const { t } = useLanguage();

  const patientLinks = [
    { to: '/patient/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/patient/games', label: 'Cognitive Games', icon: Brain },
    { to: '/patient/reminders', label: 'Reminders & Meds', icon: Bell },
    { to: '/patient/progress', label: 'My Progress', icon: LineChart },
    { to: '#voice', label: 'Voice Assistant', icon: Mic, isVoiceAction: true },
    { to: '/patient/profile', label: 'Profile & Settings', icon: User },
  ];

  const caregiverLinks = [
    { to: '/caregiver/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/caregiver/patients', label: 'My Patients', icon: Users },
    { to: '/caregiver/progress', label: 'Patient Analytics', icon: LineChart },
    { to: '/caregiver/alerts', label: 'Caregiver Alerts', icon: AlertTriangle },
    { to: '/caregiver/reports', label: 'Progress Reports', icon: FileText },
  ];

  const healthcareLinks = [
    { to: '/healthcare/dashboard', label: 'District Overview', icon: LayoutDashboard },
    { to: '/healthcare/assigned', label: 'Assigned Patients', icon: HeartPulse },
    { to: '/healthcare/analytics', label: 'Regional Analytics', icon: Activity },
    { to: '/healthcare/reports', label: 'Clinical Reports', icon: FileText },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Platform Metrics', icon: Shield },
    { to: '/admin/users', label: 'User Directory', icon: Users },
    { to: '/admin/games', label: 'Game Management', icon: Gamepad2 },
  ];

  const links =
    currentRole === 'patient'
      ? patientLinks
      : currentRole === 'caregiver'
      ? caregiverLinks
      : currentRole === 'healthcareWorker'
      ? healthcareLinks
      : adminLinks;

  return (
    <aside
      aria-label="Platform Sidebar Navigation"
      className="w-full md:w-64 bg-white border-r border-slate-200 shrink-0 p-4 min-h-[calc(100vh-5rem)] flex flex-col justify-between shadow-xs"
    >
      <div className="space-y-1">
        <div className="px-3 py-2 text-xs font-black tracking-wider text-slate-400 uppercase">
          {currentRole.replace(/([A-Z])/g, ' $1').toUpperCase()} NAVIGATION
        </div>

        {links.map((link) => {
          const Icon = link.icon;
          if ((link as any).isVoiceAction) {
            return (
              <button
                key={link.label}
                onClick={onOpenVoice}
                className="w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl text-base md:text-lg font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 transition-colors"
              >
                <Icon className="w-6 h-6 text-teal-700 animate-pulse" />
                <span>{link.label}</span>
              </button>
            );
          }

          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3.5 rounded-xl text-base md:text-lg font-semibold transition-all ${
                  isActive
                    ? 'bg-sky-700 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <Icon className="w-6 h-6" />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Elderly Support Assistance Badge */}
      <div className="p-4 bg-sky-50 rounded-2xl border border-sky-100 mt-6">
        <div className="flex items-center space-x-2 text-sky-800 font-bold text-sm mb-1">
          <HeartPulse className="w-4 h-4 text-sky-600" />
          <span>Need Help?</span>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Tap the <span className="font-bold text-teal-700">Voice Assistant</span> anytime or speak naturally in English or Hindi.
        </p>
      </div>
    </aside>
  );
};
