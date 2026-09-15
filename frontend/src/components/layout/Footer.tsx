import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Statutory Medical Disclaimer Box */}
        <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-start space-x-3 text-slate-300 text-sm md:text-base leading-relaxed">
          <ShieldCheck className="w-6 h-6 text-teal-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-white">Medical & Clinical Disclaimer:</strong>{' '}
            {t(
              'disclaimer',
              'SMRITI (स्मृति) is a supportive cognitive engagement and memory assistance platform. It is not a diagnostic device and does not replace professional medical advice, diagnosis, or clinical treatment.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: About */}
          <div className="space-y-3 md:col-span-2">
            <span className="text-2xl font-black text-white tracking-tight">
              SMRITI <span className="text-teal-400 font-normal">स्मृति</span>
            </span>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              AI-Powered Cognitive Gaming & Memory Assistance Platform for Elderly Dementia Patients in the North Eastern Region (NER).
              Built for SIH Problem Statement 26003 under the Ministry of Development of North Eastern Region (MDoNER).
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Platform</h4>
            <ul className="space-y-1.5 text-sm text-slate-400">
              <li><Link to="/patient/dashboard" className="hover:text-teal-400 transition-colors">Patient Portal</Link></li>
              <li><Link to="/caregiver/dashboard" className="hover:text-teal-400 transition-colors">Caregiver Portal</Link></li>
              <li><Link to="/healthcare/dashboard" className="hover:text-teal-400 transition-colors">Healthcare Worker Portal</Link></li>
              <li><Link to="/admin/dashboard" className="hover:text-teal-400 transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Col 3: Compliance & NER */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Compliance & Trust</h4>
            <ul className="space-y-1.5 text-sm text-slate-400">
              <li><Link to="/privacy" className="hover:text-teal-400 transition-colors">Privacy & Data Ethics</Link></li>
              <li><span className="text-slate-500">Offline-First IndexedDB Sync</span></li>
              <li><span className="text-slate-500">WCAG 2.1 AA Accessibility</span></li>
              <li><span className="text-slate-500">NER Multilingual Adaptation</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 space-y-2 md:space-y-0">
          <p>© 2026 SMRITI Platform • MDoNER SIH 26003. All rights reserved.</p>
          <div className="flex items-center space-x-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for elder cognitive well-being in the North East.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
