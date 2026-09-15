import React from 'react';
import { ShieldCheck, Lock, EyeOff, Server, Award } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900">
          Privacy, Ethics & Clinical Disclaimer
        </h1>
        <p className="text-slate-600 text-lg">
          How SMRITI protects elderly patient telemetry and ensures supportive, respectful care.
        </p>
      </div>

      {/* Prominent Medical Disclaimer Box */}
      <div className="bg-amber-50 border-2 border-amber-300 rounded-3xl p-6 space-y-3 text-amber-900">
        <div className="flex items-center space-x-2 font-black text-lg">
          <ShieldCheck className="w-6 h-6 text-amber-700" />
          <span>Statutory Medical & Diagnostic Disclaimer</span>
        </div>
        <p className="leading-relaxed text-base">
          SMRITI (स्मृति) is a supportive cognitive engagement, memory assistance, and caregiver communication platform.
          <strong> It is not a medical diagnostic device</strong> and does not evaluate, diagnose, treat, or cure dementia,
          Alzheimer’s disease, or any neurological condition. All scores and recommendations are strictly intended to provide
          gentle mental stimulation and daily organization.
        </p>
      </div>

      <div className="space-y-6 text-slate-700 leading-relaxed text-base">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center space-x-2 text-sky-800 font-bold text-lg">
            <Lock className="w-5 h-5 text-sky-600" />
            <span>Role-Based Access Control</span>
          </div>
          <p>
            Patients own their data. Linked caregivers and assigned healthcare workers can view only authorized patient
            telemetry as enforced by strict Cloud Firestore security rules.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center space-x-2 text-teal-800 font-bold text-lg">
            <Server className="w-5 h-5 text-teal-600" />
            <span>Local & Offline-First Boundary</span>
          </div>
          <p>
            When operating in low-connectivity areas across North East India, game progress and reminders remain stored securely
            in the device's local IndexedDB sandboxed environment. Telemetry synchronizes only when secure internet connectivity
            is established.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center space-x-2 text-indigo-800 font-bold text-lg">
            <EyeOff className="w-5 h-5 text-indigo-600" />
            <span>Non-Diagnostic Supportive Terminology</span>
          </div>
          <p>
            To prevent psychological anxiety among elderly users, SMRITI never presents labels such as "Dementia detected" or
            "Cognitive impairment worsening". Instead, all metrics are presented supportively as "Cognitive Activity Score" and
            "Engagement Cadence".
          </p>
        </div>
      </div>
    </div>
  );
};
