import React, { useState, useEffect } from 'react';
import { Printer, Download, FileText, CheckCircle, Brain, Calendar, ShieldCheck } from 'lucide-react';
import { api } from '../../services/api';
import { PatientInfo } from '../../types';
import { Button } from '../../components/common/Button';

export const CaregiverReports: React.FC = () => {
  const [patients, setPatients] = useState<PatientInfo[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<string>('patient-anita-101');
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const pts = await api.getPatients();
      setPatients(pts);
      if (pts.length > 0) {
        const prog = await api.getPatientProgress(selectedPatientId);
        setAnalytics(prog);
      }
    }
    load();
  }, [selectedPatientId]);

  const selectedPatient = patients.find(p => p.id === selectedPatientId) || patients[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Non-printable Controls Bar */}
      <div className="print:hidden flex flex-wrap items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">Generate Cognitive Progress Summary</h2>
          <p className="text-sm text-slate-500">
            Export or print a supportive longitudinal summary for family and community review.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={selectedPatientId}
            onChange={(e) => setSelectedPatientId(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-800"
          >
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.location})
              </option>
            ))}
          </select>

          <Button
            variant="primary"
            size="md"
            onClick={handlePrint}
            icon={<Printer className="w-5 h-5" />}
          >
            Print Report
          </Button>
        </div>
      </div>

      {/* Printable Report Document Card */}
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-md space-y-8 print:border-none print:shadow-none print:p-0">
        {/* Report Header */}
        <div className="flex items-start justify-between border-b-2 border-slate-900 pb-6">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-sky-700">
              Government of India • Ministry of Development of North Eastern Region (MDoNER)
            </span>
            <h1 className="text-3xl font-black text-slate-900 mt-1">
              SMRITI Cognitive Engagement Report
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Community Health Support Document • SIH PS 26003
            </p>
          </div>
          <div className="text-right text-xs text-slate-500">
            <p className="font-bold text-slate-900">Report Date:</p>
            <p>{new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
            <p className="mt-1 font-bold text-slate-900">Evaluation Window:</p>
            <p>Past 14 Days</p>
          </div>
        </div>

        {/* Patient Profile Snapshot */}
        {selectedPatient && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200 text-sm">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">Patient Name</span>
              <p className="font-extrabold text-slate-900 text-base">{selectedPatient.name}</p>
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">Age & Gender</span>
              <p className="font-bold text-slate-800 text-base">
                {selectedPatient.age} Yrs / {selectedPatient.gender}
              </p>
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">District & State</span>
              <p className="font-bold text-slate-800 text-base">
                {selectedPatient.location}, {selectedPatient.state}
              </p>
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">Engagement Status</span>
              <p className="font-bold text-emerald-700 text-base capitalize">
                {selectedPatient.currentStatus.replace('_', ' ')}
              </p>
            </div>
          </div>
        )}

        {/* Core Longitudinal Metrics */}
        {analytics && (
          <div className="space-y-4">
            <h3 className="text-lg font-black text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
              1. Quantitative Activity Telemetry
            </h3>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-xl border border-slate-200">
                <span className="text-xs font-bold text-slate-500 uppercase">Overall Score</span>
                <p className="text-3xl font-black text-sky-800 mt-1">
                  {analytics.summary.overallScore}%
                </p>
                <span className="text-xs text-slate-400">Baseline normalized</span>
              </div>
              <div className="p-4 rounded-xl border border-slate-200">
                <span className="text-xs font-bold text-slate-500 uppercase">Completed Sessions</span>
                <p className="text-3xl font-black text-teal-800 mt-1">
                  {analytics.summary.totalGamesPlayed}
                </p>
                <span className="text-xs text-slate-400">14-day cumulative</span>
              </div>
              <div className="p-4 rounded-xl border border-slate-200">
                <span className="text-xs font-bold text-slate-500 uppercase">Reminder Adherence</span>
                <p className="text-3xl font-black text-emerald-800 mt-1">88%</p>
                <span className="text-xs text-slate-400">Medicine & hydration</span>
              </div>
            </div>

            {/* Domain Breakdown Table */}
            <div className="pt-2">
              <h4 className="text-sm font-bold text-slate-700 mb-2">Cognitive Domains Exercised:</h4>
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100/70">
                    <th className="p-2.5 font-bold text-slate-700">Domain / Activity</th>
                    <th className="p-2.5 font-bold text-slate-700">Completed Sessions</th>
                    <th className="p-2.5 font-bold text-slate-700">Average Accuracy Score</th>
                    <th className="p-2.5 font-bold text-slate-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {analytics.gameBreakdown.map((row: any) => (
                    <tr key={row.game} className="border-b border-slate-100">
                      <td className="p-2.5 font-semibold text-slate-800">{row.name}</td>
                      <td className="p-2.5 text-slate-600">{row.sessions} sessions</td>
                      <td className="p-2.5 font-bold text-sky-800">{row.avgScore}%</td>
                      <td className="p-2.5">
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                          Engaged
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Supportive Recommendations */}
        <div className="space-y-3 pt-2">
          <h3 className="text-lg font-black text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
            2. Supportive Follow-Up Guidance
          </h3>
          <ul className="space-y-2 text-sm text-slate-700 list-disc list-inside leading-relaxed">
            <li>
              <strong>Sustain Daily Rhythm:</strong> Continue encouraging morning participation in Memory Match and Object Memory games.
            </li>
            <li>
              <strong>Hydration Cadence:</strong> Maintain prompt reminders for afternoon water and tea breaks.
            </li>
            <li>
              <strong>Gentle Physical Activity:</strong> Complement cognitive puzzles with short 15-minute garden walks to promote circulation.
            </li>
          </ul>
        </div>

        {/* Mandatory Non-Diagnostic Disclaimer */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-slate-400 inline mr-1" />
          <strong>Important Clinical Notice:</strong> This summary is generated for personal cognitive stimulation, family awareness, and community monitoring. It is not an official medical diagnostic report and does not replace clinical neurology evaluations.
        </div>
      </div>
    </div>
  );
};
