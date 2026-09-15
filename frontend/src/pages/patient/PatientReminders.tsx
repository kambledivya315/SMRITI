import React, { useState, useEffect } from 'react';
import { ReminderItem } from '../../types';
import { api } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import {
  Bell,
  CheckCircle,
  Plus,
  Trash2,
  Clock,
  Pill,
  Droplet,
  Calendar,
  Activity,
  Volume2,
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { voiceService } from '../../services/voiceService';

export const PatientReminders: React.FC = () => {
  const { currentUser } = useAuth();
  const patientId = currentUser?.id || 'patient-anita-101';

  const [reminders, setReminders] = useState<ReminderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<ReminderItem['type']>('medicine');
  const [newTime, setNewTime] = useState('09:00');
  const [newNotes, setNewNotes] = useState('');

  const loadReminders = async () => {
    setLoading(true);
    const data = await api.getReminders(patientId);
    setReminders(data);
    setLoading(false);
  };

  useEffect(() => {
    loadReminders();
  }, [patientId]);

  const handleToggleComplete = async (reminder: ReminderItem) => {
    const nextStatus = reminder.status === 'completed' ? 'pending' : 'completed';
    const updated = await api.updateReminder(reminder.id, { status: nextStatus });
    if (updated) {
      setReminders(reminders.map(r => (r.id === reminder.id ? updated : r)));
    }
  };

  const handleDelete = async (id: string) => {
    await api.deleteReminder(id);
    setReminders(reminders.filter(r => r.id !== id));
  };

  const handleCreateReminder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newTime) return;

    await api.createReminder({
      patientId,
      title: newTitle.trim(),
      type: newType,
      time: newTime,
      repeat: 'daily',
      notes: newNotes.trim(),
    });

    setNewTitle('');
    setNewNotes('');
    setIsModalOpen(false);
    loadReminders();
  };

  const handleReadAloud = (reminder: ReminderItem) => {
    const text = `Reminder: ${reminder.title} at ${reminder.time}. ${reminder.notes || ''}`;
    voiceService.speak(text);
  };

  const getTypeIcon = (type: ReminderItem['type']) => {
    switch (type) {
      case 'medicine': return <Pill className="w-6 h-6 text-rose-600" />;
      case 'hydration': return <Droplet className="w-6 h-6 text-sky-600" />;
      case 'activity': return <Activity className="w-6 h-6 text-emerald-600" />;
      case 'appointment': return <Calendar className="w-6 h-6 text-amber-600" />;
      default: return <Bell className="w-6 h-6 text-indigo-600" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-teal-700 font-bold text-sm uppercase tracking-wider">
            <Bell className="w-5 h-5" />
            <span>Daily Memory & Health Assistant</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mt-1">
            My Reminders & Meds (मेरी दवाइयां)
          </h1>
          <p className="text-base sm:text-lg text-slate-600 mt-1">
            Simple notifications for medicines, water, appointments, and daily exercises.
          </p>
        </div>

        <Button
          variant="primary"
          size="elderly"
          onClick={() => setIsModalOpen(true)}
          icon={<Plus className="w-6 h-6" />}
          className="text-lg shadow-md"
        >
          Add Reminder
        </Button>
      </div>

      {/* Reminders List */}
      <div className="space-y-4">
        {reminders.map((reminder) => {
          const isDone = reminder.status === 'completed';
          return (
            <div
              key={reminder.id}
              className={`p-6 rounded-3xl border-2 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                isDone
                  ? 'bg-slate-50/80 border-slate-200 opacity-80'
                  : 'bg-white border-slate-200 hover:border-sky-300 shadow-sm'
              }`}
            >
              <div className="flex items-start space-x-4 flex-1">
                <div
                  className={`p-3 rounded-2xl flex items-center justify-center shrink-0 ${
                    isDone ? 'bg-slate-200' : 'bg-sky-50'
                  }`}
                >
                  {getTypeIcon(reminder.type)}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-black text-slate-900">{reminder.time}</span>
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {reminder.type}
                    </span>
                  </div>
                  <h3
                    className={`text-xl sm:text-2xl font-bold ${
                      isDone ? 'line-through text-slate-500' : 'text-slate-900'
                    }`}
                  >
                    {reminder.title}
                  </h3>
                  {reminder.notes && (
                    <p className="text-sm text-slate-500">{reminder.notes}</p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                {/* Voice Read Aloud */}
                <button
                  onClick={() => handleReadAloud(reminder)}
                  className="p-3 text-slate-500 hover:text-sky-700 hover:bg-sky-50 rounded-2xl transition-colors"
                  title="Read aloud"
                  aria-label="Read reminder aloud"
                >
                  <Volume2 className="w-6 h-6" />
                </button>

                {/* Mark Complete Toggle Button */}
                <Button
                  variant={isDone ? 'outline' : 'success'}
                  size="lg"
                  onClick={() => handleToggleComplete(reminder)}
                  icon={<CheckCircle className="w-6 h-6" />}
                  className="font-bold min-h-[50px]"
                >
                  {isDone ? 'Done ✓' : 'Mark Done'}
                </Button>

                {/* Delete */}
                <button
                  onClick={() => handleDelete(reminder.id)}
                  className="p-3 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-colors"
                  title="Delete reminder"
                  aria-label="Delete reminder"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          );
        })}

        {reminders.length === 0 && (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-3">
            <Bell className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-xl font-bold text-slate-700">No Reminders Scheduled</h3>
            <p className="text-slate-500">You are all caught up for today!</p>
          </div>
        )}
      </div>

      {/* Create Reminder Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Reminder (नया रिमाइंडर जोड़ें)"
        maxWidth="md"
      >
        <form onSubmit={handleCreateReminder} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              Title / Medicine Name
            </label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Blood pressure medicine, Drink water"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-lg focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Type</label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as any)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-base focus:ring-2 focus:ring-sky-500"
              >
                <option value="medicine">Medicine (दवा)</option>
                <option value="hydration">Water / Hydration (पानी)</option>
                <option value="activity">Daily Walk / Exercise (व्यायाम)</option>
                <option value="appointment">Doctor / Tele-Health (डॉक्टर)</option>
                <option value="custom">Other Note (अन्य)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Time</label>
              <input
                type="time"
                required
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-base focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              Helpful Notes (optional)
            </label>
            <input
              type="text"
              value={newNotes}
              onChange={(e) => setNewNotes(e.target.value)}
              placeholder="e.g. Take after breakfast with warm water"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-base focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="pt-4 flex justify-end space-x-3">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="lg">
              Save Reminder
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
