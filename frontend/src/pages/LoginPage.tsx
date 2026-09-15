import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, UserCheck, Shield, HeartPulse, Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { UserRole } from '../types';
import { Button } from '../components/common/Button';

export const LoginPage: React.FC = () => {
  const { loginAsDemo } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<UserRole>('patient');

  const handleRoleLogin = (role: UserRole) => {
    loginAsDemo(role);
    if (role === 'patient') navigate('/patient/dashboard');
    else if (role === 'caregiver') navigate('/caregiver/dashboard');
    else if (role === 'healthcareWorker') navigate('/healthcare/dashboard');
    else navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <div className="w-16 h-16 bg-gradient-to-tr from-sky-700 to-teal-600 rounded-3xl mx-auto flex items-center justify-center text-white shadow-lg">
          <Brain className="w-9 h-9" />
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">
          Welcome to SMRITI <span className="text-teal-700 font-sans">स्मृति</span>
        </h2>
        <p className="text-slate-600 text-base">
          Select a role or choose a 1-Click Judge Demo Profile:
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl px-4">
        <div className="bg-white py-8 px-6 sm:px-10 shadow-xl rounded-3xl border border-slate-200 space-y-6">
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
              1-Click Demo Profiles (For SIH Judges & Evaluators)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Demo 1: Patient */}
              <button
                onClick={() => handleRoleLogin('patient')}
                className="p-4 rounded-2xl border-2 border-sky-200 hover:border-sky-500 bg-sky-50/50 hover:bg-sky-50 text-left transition-all group flex items-start space-x-3"
              >
                <span className="text-3xl">👵</span>
                <div>
                  <h4 className="font-extrabold text-slate-900 group-hover:text-sky-800">
                    Anita Devi (68)
                  </h4>
                  <p className="text-xs text-slate-600 font-medium">Patient Dashboard</p>
                  <span className="text-[11px] text-teal-700 font-bold block mt-1">Guwahati, Assam</span>
                </div>
              </button>

              {/* Demo 2: Caregiver */}
              <button
                onClick={() => handleRoleLogin('caregiver')}
                className="p-4 rounded-2xl border-2 border-teal-200 hover:border-teal-500 bg-teal-50/50 hover:bg-teal-50 text-left transition-all group flex items-start space-x-3"
              >
                <span className="text-3xl">👨‍👦</span>
                <div>
                  <h4 className="font-extrabold text-slate-900 group-hover:text-teal-800">
                    Rajesh Sharma
                  </h4>
                  <p className="text-xs text-slate-600 font-medium">Caregiver Dashboard</p>
                  <span className="text-[11px] text-teal-700 font-bold block mt-1">4 Monitored Patients</span>
                </div>
              </button>

              {/* Demo 3: Healthcare Worker */}
              <button
                onClick={() => handleRoleLogin('healthcareWorker')}
                className="p-4 rounded-2xl border-2 border-indigo-200 hover:border-indigo-500 bg-indigo-50/50 hover:bg-indigo-50 text-left transition-all group flex items-start space-x-3"
              >
                <span className="text-3xl">🩺</span>
                <div>
                  <h4 className="font-extrabold text-slate-900 group-hover:text-indigo-800">
                    Dr. Priya Baruah
                  </h4>
                  <p className="text-xs text-slate-600 font-medium">Community Health Officer</p>
                  <span className="text-[11px] text-indigo-700 font-bold block mt-1">Kamrup District</span>
                </div>
              </button>

              {/* Demo 4: Administrator */}
              <button
                onClick={() => handleRoleLogin('admin')}
                className="p-4 rounded-2xl border-2 border-slate-200 hover:border-slate-500 bg-slate-50 text-left transition-all group flex items-start space-x-3"
              >
                <span className="text-3xl">🛡️</span>
                <div>
                  <h4 className="font-extrabold text-slate-900 group-hover:text-slate-800">
                    NER Administrator
                  </h4>
                  <p className="text-xs text-slate-600 font-medium">Regional Health Metrics</p>
                  <span className="text-[11px] text-slate-500 font-bold block mt-1">Shillong Office</span>
                </div>
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>No passwords required in Demo Mode</span>
            <span className="font-bold text-teal-700">SIH PS 26003</span>
          </div>
        </div>
      </div>
    </div>
  );
};
