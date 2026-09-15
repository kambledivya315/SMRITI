import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAccessibility, FontScale } from '../../contexts/AccessibilityContext';
import { User, Phone, MapPin, Globe, Sun, Moon, Type, ShieldCheck } from 'lucide-react';

export const PatientProfile: React.FC = () => {
  const { currentUser } = useAuth();
  const { language, setLanguage } = useLanguage();
  const { highContrast, toggleHighContrast, fontScale, setFontScale } = useAccessibility();

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      <div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
          Profile & Preferences (प्रोफ़ाइल व सेटिंग्स)
        </h1>
        <p className="text-base sm:text-lg text-slate-600 mt-1">
          Manage your personal details, caregiver linkage, and accessibility preferences.
        </p>
      </div>

      {/* Profile Details Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 bg-sky-100 text-sky-800 rounded-3xl flex items-center justify-center text-4xl shadow-inner">
            👵
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">{currentUser?.name || 'Anita Devi'}</h2>
            <p className="text-slate-500 text-sm">Age: 68 • Kamrup Metropolitan, Assam</p>
            <span className="inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
              Active Patient Profile
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-slate-700">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Emergency Caregiver Contact
            </span>
            <p className="font-bold text-slate-900 text-lg">Rajesh Sharma (Son)</p>
            <p className="text-sm text-slate-600 flex items-center space-x-1">
              <Phone className="w-4 h-4 text-teal-600" />
              <span>+91 98640 54321</span>
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Assigned Health Officer
            </span>
            <p className="font-bold text-slate-900 text-lg">Dr. Priya Baruah</p>
            <p className="text-sm text-slate-600">Kamrup District Community Health Center</p>
          </div>
        </div>
      </div>

      {/* Accessibility & Display Settings */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-xl sm:text-2xl font-black text-slate-900">
          Accessibility Preferences (सरल प्रदर्शन सेटिंग्स)
        </h3>

        {/* Text Size Scaler */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-600 uppercase tracking-wider flex items-center space-x-1.5">
            <Type className="w-4 h-4 text-sky-600" />
            <span>Text Font Size (अक्षर का आकार)</span>
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(['normal', 'large', 'extra-large'] as FontScale[]).map((scale) => (
              <button
                key={scale}
                onClick={() => setFontScale(scale)}
                className={`py-3 px-4 rounded-2xl font-bold capitalize transition-all border-2 ${
                  fontScale === scale
                    ? 'border-sky-600 bg-sky-50 text-sky-900 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {scale.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* High Contrast Toggle */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
          <div className="space-y-0.5">
            <span className="font-bold text-slate-900 text-lg flex items-center space-x-2">
              <Sun className="w-5 h-5 text-amber-600" />
              <span>High Contrast Mode (उच्च कंट्रास्ट)</span>
            </span>
            <p className="text-xs text-slate-500">Improves visibility and text readability</p>
          </div>
          <button
            onClick={toggleHighContrast}
            className={`px-6 py-2.5 rounded-xl font-bold text-base transition-colors ${
              highContrast ? 'bg-amber-600 text-white' : 'bg-slate-200 text-slate-800'
            }`}
          >
            {highContrast ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Language Selection */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
          <div className="space-y-0.5">
            <span className="font-bold text-slate-900 text-lg flex items-center space-x-2">
              <Globe className="w-5 h-5 text-teal-600" />
              <span>Language (भाषा)</span>
            </span>
            <p className="text-xs text-slate-500">Switch between English and Hindi</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setLanguage('en')}
              className={`px-4 py-2 rounded-xl font-bold ${
                language === 'en' ? 'bg-teal-700 text-white' : 'bg-white text-slate-700 border'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage('hi')}
              className={`px-4 py-2 rounded-xl font-bold ${
                language === 'hi' ? 'bg-teal-700 text-white' : 'bg-white text-slate-700 border'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
