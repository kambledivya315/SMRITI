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
      case 'patient': return 'Anita Devi (Patient)';
      case 'caregiver': return 'Rajesh Sharma (Caregiver)';
      case 'healthcareWorker': return 'Dr. Priya Baruah (Healthcare)';
      case 'admin': return 'NER Administrator';
      default: return 'User';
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

            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="flex items-center space-x-1.5 px-3 py-2 text-slate-700 hover:bg-slate-100 rounded-xl border border-slate-200 font-medium transition-colors"
              title="Toggle English / Hindi"
            >
              <Globe className="w-4 h-4 text-slate-500" />
              <span className="font-bold">{language === 'en' ? 'हिन्दी' : 'EN'}</span>
            </button>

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
                    Switch Active Demo Role
                  </div>
                  <button
                    onClick={() => handleRoleSelect('patient')}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-sky-50 flex items-center space-x-2 text-slate-800 font-medium"
                  >
                    <span>👵</span>
                    <span>Anita Devi (Patient, 68)</span>
                  </button>
                  <button
                    onClick={() => handleRoleSelect('caregiver')}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-sky-50 flex items-center space-x-2 text-slate-800 font-medium"
                  >
                    <span>👨‍👦</span>
                    <span>Rajesh Sharma (Caregiver)</span>
                  </button>
                  <button
                    onClick={() => handleRoleSelect('healthcareWorker')}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-sky-50 flex items-center space-x-2 text-slate-800 font-medium"
                  >
                    <span>🩺</span>
                    <span>Dr. Priya Baruah (CHO)</span>
                  </button>
                  <button
                    onClick={() => handleRoleSelect('admin')}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-sky-50 flex items-center space-x-2 text-slate-800 font-medium"
                  >
                    <span>🛡️</span>
                    <span>NER Administrator</span>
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
              Dashboard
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
            <span className="text-sm font-bold text-slate-500">Active Role:</span>
            <span className="text-sm font-extrabold text-sky-700">{getRoleLabel(currentRole)}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleRoleSelect('patient')}
              className="p-3 text-sm font-semibold bg-slate-100 rounded-xl text-slate-800 text-left"
            >
              👵 Anita Devi (Patient)
            </button>
            <button
              onClick={() => handleRoleSelect('caregiver')}
              className="p-3 text-sm font-semibold bg-slate-100 rounded-xl text-slate-800 text-left"
            >
              👨‍👦 Rajesh (Caregiver)
            </button>
            <button
              onClick={() => handleRoleSelect('healthcareWorker')}
              className="p-3 text-sm font-semibold bg-slate-100 rounded-xl text-slate-800 text-left"
            >
              🩺 Dr. Baruah (CHO)
            </button>
            <button
              onClick={() => handleRoleSelect('admin')}
              className="p-3 text-sm font-semibold bg-slate-100 rounded-xl text-slate-800 text-left"
            >
              🛡️ Administrator
            </button>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-100">
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="px-4 py-2 bg-slate-100 rounded-xl font-bold text-slate-800"
            >
              Language: {language === 'en' ? 'हिन्दी' : 'English'}
            </button>
            <button
              onClick={toggleHighContrast}
              className="px-4 py-2 bg-slate-100 rounded-xl font-bold text-slate-800"
            >
              Contrast: {highContrast ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
