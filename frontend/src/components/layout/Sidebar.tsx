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
    { to: '/patient/dashboard', labelKey: 'nav_dashboard', defaultLabel: 'Dashboard', icon: LayoutDashboard },
    { to: '/patient/games', labelKey: 'nav_cognitive_games', defaultLabel: 'Cognitive Games', icon: Brain },
    { to: '/patient/reminders', labelKey: 'nav_reminders_meds', defaultLabel: 'Reminders & Meds', icon: Bell },
    { to: '/patient/progress', labelKey: 'nav_my_progress', defaultLabel: 'My Progress', icon: LineChart },
    { to: '#voice', labelKey: 'voice_assistant', defaultLabel: 'Voice Assistant', icon: Mic, isVoiceAction: true },
    { to: '/patient/profile', labelKey: 'nav_profile_settings', defaultLabel: 'Profile & Settings', icon: User },
  ];

  const caregiverLinks = [
    { to: '/caregiver/dashboard', labelKey: 'nav_dashboard', defaultLabel: 'Dashboard', icon: LayoutDashboard },
    { to: '/caregiver/patients', labelKey: 'nav_my_patients', defaultLabel: 'My Patients', icon: Users },
    { to: '/caregiver/progress', labelKey: 'nav_patient_analytics', defaultLabel: 'Patient Analytics', icon: LineChart },
    { to: '/caregiver/alerts', labelKey: 'nav_caregiver_alerts', defaultLabel: 'Caregiver Alerts', icon: AlertTriangle },
    { to: '/caregiver/reports', labelKey: 'nav_progress_reports', defaultLabel: 'Progress Reports', icon: FileText },
  ];

  const healthcareLinks = [
    { to: '/healthcare/dashboard', labelKey: 'nav_district_overview', defaultLabel: 'District Overview', icon: LayoutDashboard },
    { to: '/healthcare/assigned', labelKey: 'nav_assigned_patients', defaultLabel: 'Assigned Patients', icon: HeartPulse },
    { to: '/healthcare/analytics', labelKey: 'nav_regional_analytics', defaultLabel: 'Regional Analytics', icon: Activity },
    { to: '/healthcare/reports', labelKey: 'nav_clinical_reports', defaultLabel: 'Clinical Reports', icon: FileText },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', labelKey: 'nav_platform_metrics', defaultLabel: 'Platform Metrics', icon: Shield },
    { to: '/admin/users', labelKey: 'nav_user_directory', defaultLabel: 'User Directory', icon: Users },
    { to: '/admin/games', labelKey: 'nav_game_management', defaultLabel: 'Game Management', icon: Gamepad2 },
  ];

  const links =
    currentRole === 'patient'
      ? patientLinks
      : currentRole === 'caregiver'
      ? caregiverLinks
      : currentRole === 'healthcareWorker'
      ? healthcareLinks
      : adminLinks;

  const roleNavKey =
    currentRole === 'patient'
      ? 'patient_navigation'
      : currentRole === 'caregiver'
      ? 'caregiver_navigation'
      : currentRole === 'healthcareWorker'
      ? 'healthcare_navigation'
      : 'admin_navigation';

  return (
    <aside
      aria-label="Platform Sidebar Navigation"
      className="w-full md:w-64 bg-white border-r border-slate-200 shrink-0 p-4 min-h-[calc(100vh-5rem)] flex flex-col justify-between shadow-xs"
    >
      <div className="space-y-1">
        <div className="px-3 py-2 text-xs font-black tracking-wider text-slate-400 uppercase">
          {t(roleNavKey, `${currentRole.replace(/([A-Z])/g, ' $1').toUpperCase()} NAVIGATION`)}
        </div>

        {links.map((link) => {
          const Icon = link.icon;
          const label = t(link.labelKey, link.defaultLabel);
          if ((link as any).isVoiceAction) {
            return (
              <button
                key={link.to}
                onClick={onOpenVoice}
                className="w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl text-base md:text-lg font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 transition-colors"
              >
                <Icon className="w-6 h-6 text-teal-700 animate-pulse" />
                <span>{label}</span>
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
              <span>{label}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Elderly Support Assistance Badge */}
      <div className="p-4 bg-sky-50 rounded-2xl border border-sky-100 mt-6">
        <div className="flex items-center space-x-2 text-sky-800 font-bold text-sm mb-1">
          <HeartPulse className="w-4 h-4 text-sky-600" />
          <span>{t('need_help', 'Need Help?')}</span>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          {t(
            'need_help_desc',
            'Tap the Voice Assistant anytime or speak naturally in your chosen language.'
          )}
        </p>
      </div>
    </aside>
  );
};
