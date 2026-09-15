import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, Bell, Clock, ShieldCheck } from 'lucide-react';
import { api } from '../../services/api';
import { CaregiverAlertItem } from '../../types';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';

export const CaregiverAlerts: React.FC = () => {
  const caregiverId = 'caregiver-rajesh-201';
  const [alerts, setAlerts] = useState<CaregiverAlertItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAlerts = async () => {
    setLoading(true);
    const data = await api.getAlerts(caregiverId);
    setAlerts(data);
    setLoading(false);
  };

  useEffect(() => {
    loadAlerts();
  }, [caregiverId]);

  const handleMarkRead = async (id: string) => {
    await api.markAlertRead(id);
    setAlerts(alerts.map(a => (a.id === id ? { ...a, read: true } : a)));
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      <div>
        <div className="flex items-center space-x-2 text-amber-700 font-bold text-sm uppercase tracking-wider">
          <AlertTriangle className="w-5 h-5" />
          <span>Supportive Care Notifications</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mt-1">
          Caregiver Alerts Log
        </h1>
        <p className="text-slate-600 text-base mt-1">
          Non-diagnostic proactive check-ins triggered by missed reminders or altered cognitive activity rhythms.
        </p>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-6 rounded-3xl border-2 transition-all space-y-3 ${
              alert.read
                ? 'bg-white border-slate-200 opacity-80'
                : 'bg-amber-50/50 border-amber-300 shadow-sm'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">
                  {alert.type === 'missed_reminder' ? '💊' : '📉'}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{alert.title}</h3>
                  <span className="text-xs font-bold text-sky-800">
                    Patient: {alert.patientName}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Badge variant={alert.severity === 'high' ? 'danger' : alert.severity === 'medium' ? 'warning' : 'info'}>
                  {alert.severity.toUpperCase()} PRIORITY
                </Badge>
                {!alert.read && (
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => handleMarkRead(alert.id)}
                    className="text-xs py-1.5 px-3 min-h-[36px]"
                  >
                    Mark Reviewed
                  </Button>
                )}
              </div>
            </div>

            <p className="text-slate-700 text-sm md:text-base leading-relaxed pl-10">
              {alert.message}
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-400 pl-10">
              <span>Triggered: {new Date(alert.createdAt).toLocaleString()}</span>
              <span>Guidance: Check in with friendly contact</span>
            </div>
          </div>
        ))}

        {alerts.length === 0 && (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-3">
            <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
            <h3 className="text-xl font-bold text-slate-800">All Clear</h3>
            <p className="text-slate-500">No active alerts. All monitored patients are engaged normally.</p>
          </div>
        )}
      </div>

      <div className="p-5 rounded-2xl bg-sky-50 border border-sky-200 text-sky-900 text-sm flex items-start space-x-3">
        <ShieldCheck className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
        <p>
          <strong>Ethical Communication Principle:</strong> SMRITI alerts are designed to foster family connection,
          never to deliver clinical emergencies or diagnostic anxiety.
        </p>
      </div>
    </div>
  );
};
