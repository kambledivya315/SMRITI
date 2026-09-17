import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Brain,
  Mic,
  Sun,
  Moon,
  Globe,
  UserCheck,
  Menu,
  X,
  LogOut,
  ShieldAlert,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import { UserRole } from '../../types';

interface NavbarProps {
  onOpenVoice: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenVoice }) => {
  const { currentUser, currentRole, loginAsDemo, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { highContrast, toggleHighContrast } = useAccessibility();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleRoleSelect = (role: UserRole) => {
    loginAsDemo(role);
    setRoleDropdownOpen(false);
    setMobileMenuOpen(false);
    if (role === 'patient') navigate('/patient/dashboard');
    else if (role === 'caregiver') navigate('/caregiver/dashboard');
    else if (role === 'healthcareWorker') navigate('/healthcare/dashboard');
    else if (role === 'admin') navigate('/admin/dashboard');
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case 'patient': return t('patient_role_label', 'Anita Devi (Patient, 68)');
      case 'caregiver': return t('caregiver_role_label', 'Rajesh Sharma (Caregiver)');
      case 'healthcareWorker': return t('healthcare_role_label', 'Dr. Priya Baruah (CHO)');
      case 'admin': return t('admin_role_label', 'NER Administrator');
      default: return t('user', 'User');
    }
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-3 focus:outline-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-700 to-teal-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <Brain className="w-7 h-7" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-slate-900 group-hover:text-sky-700 transition-colors">
                SMRITI <span className="text-sm font-semibold text-teal-700 font-sans">स्मृति</span>
              </span>
              <p className="text-xs font-semibold text-slate-700 tracking-wider uppercase">
                MDoNER • PS 26003
              </p>
            </div>
          </Link>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Voice Assistant Button */}
            <button
              onClick={onOpenVoice}
              className="flex items-center space-x-2 px-4 py-2.5 bg-teal-50 text-teal-800 border border-teal-200 rounded-xl hover:bg-teal-100 transition-all font-semibold shadow-xs"
              aria-label="Open Voice Assistant"
            >
              <Mic className="w-5 h-5 text-teal-700 animate-pulse" />
              <span>{t('voice_assistant', 'Voice Assistant')}</span>
            </button>

            {/* Language Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center space-x-1.5 px-3.5 py-2 text-slate-700 hover:bg-slate-100 rounded-xl border border-slate-200 font-bold transition-all shadow-2xs"
                title="Select Language / ভাষা সলনি কৰক"
                aria-haspopup="true"
                aria-expanded={langDropdownOpen}
              >
                <Globe className="w-4 h-4 text-sky-600" />
                <span className="text-sm">
                  {language === 'as' ? 'অসমীয়া' : language === 'hi' ? 'हिन्दी' : 'English'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-1.5 text-2xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                    Language / ভাষা
                  </div>
                  {[
                    { code: 'en' as const, label: 'English', native: 'English' },
                    { code: 'hi' as const, label: 'हिन्दी', native: 'Hindi' },
                    { code: 'as' as const, label: 'অসমীয়া', native: 'Assamese' },
                  ].map((item) => (
                    <button
                      key={item.code}
                      onClick={() => {
                        setLanguage(item.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-sm flex items-center justify-between transition-colors ${
                        language === item.code
                          ? 'bg-sky-50 text-sky-900 font-black'
                          : 'text-slate-700 hover:bg-slate-50 font-medium'
                      }`}
                    >
                      <span className="text-base">{item.label}</span>
                      <span className="text-xs text-slate-400 font-normal">{item.native}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* High Contrast Mode Toggle */}
            <button
              onClick={toggleHighContrast}
              className={`p-2.5 rounded-xl border transition-colors ${
                highContrast
                  ? 'bg-amber-100 text-amber-900 border-amber-300'
                  : 'text-slate-600 hover:bg-slate-100 border-slate-200'
              }`}
              title="Toggle High Contrast for Accessibility"
              aria-label="Toggle High Contrast"
            >
              {highContrast ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center space-x-2 px-4 py-2 bg-slate-100 text-slate-800 rounded-xl hover:bg-slate-200 font-semibold border border-slate-300 transition-all"
                aria-haspopup="true"
                aria-expanded={roleDropdownOpen}
              >
                <UserCheck className="w-4 h-4 text-sky-700" />
                <span className="text-sm max-w-[150px] truncate">{getRoleLabel(currentRole)}</span>
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                    {t('switch_demo_role', 'Switch Active Demo Role')}
                  </div>
                  <button
                    onClick={() => handleRoleSelect('patient')}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-sky-50 flex items-center space-x-2 text-slate-800 font-medium"
                  >
                    <span>👵</span>
                    <span>{t('patient_role_label', 'Anita Devi (Patient, 68)')}</span>
                  </button>
                  <button
                    onClick={() => handleRoleSelect('caregiver')}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-sky-50 flex items-center space-x-2 text-slate-800 font-medium"
                  >
                    <span>👨‍👦</span>
                    <span>{t('caregiver_role_label', 'Rajesh Sharma (Caregiver)')}</span>
                  </button>
                  <button
                    onClick={() => handleRoleSelect('healthcareWorker')}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-sky-50 flex items-center space-x-2 text-slate-800 font-medium"
                  >
                    <span>🩺</span>
                    <span>{t('healthcare_role_label', 'Dr. Priya Baruah (CHO)')}</span>
                  </button>
                  <button
                    onClick={() => handleRoleSelect('admin')}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-sky-50 flex items-center space-x-2 text-slate-800 font-medium"
                  >
                    <span>🛡️</span>
                    <span>{t('admin_role_label', 'NER Administrator')}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Quick Demo button if on landing */}
            <Link
              to={
                currentRole === 'patient'
                  ? '/patient/dashboard'
                  : currentRole === 'caregiver'
                  ? '/caregiver/dashboard'
                  : currentRole === 'healthcareWorker'
                  ? '/healthcare/dashboard'
                  : '/admin/dashboard'
              }
              className="px-5 py-2.5 bg-sky-700 hover:bg-sky-800 text-white rounded-xl font-bold shadow-md hover:shadow-lg transition-all"
            >
              {t('dashboard', 'Dashboard')}
            </Link>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={onOpenVoice}
              className="p-2 text-teal-700 bg-teal-50 rounded-xl"
              aria-label="Voice"
            >
              <Mic className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-4 pb-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-slate-500">{t('active_role', 'Active Role')}:</span>
            <span className="text-sm font-extrabold text-sky-700">{getRoleLabel(currentRole)}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleRoleSelect('patient')}
              className="p-3 text-sm font-semibold bg-slate-100 rounded-xl text-slate-800 text-left hover:bg-sky-50"
            >
              👵 {t('patient_role_label', 'Anita Devi (Patient, 68)')}
            </button>
            <button
              onClick={() => handleRoleSelect('caregiver')}
              className="p-3 text-sm font-semibold bg-slate-100 rounded-xl text-slate-800 text-left hover:bg-sky-50"
            >
              👨‍👦 {t('caregiver_role_label', 'Rajesh Sharma (Caregiver)')}
            </button>
            <button
              onClick={() => handleRoleSelect('healthcareWorker')}
              className="p-3 text-sm font-semibold bg-slate-100 rounded-xl text-slate-800 text-left hover:bg-sky-50"
            >
              🩺 {t('healthcare_role_label', 'Dr. Priya Baruah (CHO)')}
            </button>
            <button
              onClick={() => handleRoleSelect('admin')}
              className="p-3 text-sm font-semibold bg-slate-100 rounded-xl text-slate-800 text-left hover:bg-sky-50"
            >
              🛡️ {t('admin_role_label', 'NER Administrator')}
            </button>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              {t('language_label', 'Language')}:
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setLanguage('en')}
                className={`py-2 px-2 text-xs font-bold rounded-xl border text-center transition-colors ${
                  language === 'en'
                    ? 'bg-sky-700 text-white border-sky-700 shadow-xs'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('hi')}
                className={`py-2 px-2 text-xs font-bold rounded-xl border text-center transition-colors ${
                  language === 'hi'
                    ? 'bg-sky-700 text-white border-sky-700 shadow-xs'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                हिन्दी
              </button>
              <button
                onClick={() => setLanguage('as')}
                className={`py-2 px-2 text-xs font-bold rounded-xl border text-center transition-colors ${
                  language === 'as'
                    ? 'bg-sky-700 text-white border-sky-700 shadow-xs'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                অসমীয়া
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-slate-100">
            <span className="text-sm font-bold text-slate-600">
              {t('high_contrast_label', 'High Contrast Mode')}:
            </span>
            <button
              onClick={toggleHighContrast}
              className={`px-4 py-2 rounded-xl font-bold text-sm ${
                highContrast ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-800'
              }`}
            >
              {highContrast ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
