import { Request, Response } from 'express';
import { store } from '../services/store';
import { Reminder, CaregiverAlert } from '../types';

export const getRemindersByPatient = (req: Request, res: Response) => {
  const { patientId } = req.params;

  const reminders = Array.from(store.reminders.values())
    .filter(r => r.patientId === patientId)
    .sort((a, b) => a.time.localeCompare(b.time));

  return res.json({ reminders });
};

export const createReminder = (req: Request, res: Response) => {
  const { patientId, title, type, time, repeat, notes } = req.body;

  if (!patientId || !title || !time) {
    return res.status(400).json({ error: 'Patient ID, title, and time are required' });
  }

  const newReminder: Reminder = {
    id: `rem-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    patientId,
    title,
    type: type || 'medicine',
    time,
    repeat: repeat || 'daily',
    status: 'pending',
    notes: notes || '',
  };

  store.reminders.set(newReminder.id, newReminder);

  return res.status(201).json({ success: true, reminder: newReminder });
};

export const updateReminder = (req: Request, res: Response) => {
  const { id } = req.params;
  const reminder = store.reminders.get(id);

  if (!reminder) {
    return res.status(404).json({ error: 'Reminder not found' });
  }

  const { title, type, time, repeat, status, notes } = req.body;

  if (title !== undefined) reminder.title = title;
  if (type !== undefined) reminder.type = type;
  if (time !== undefined) reminder.time = time;
  if (repeat !== undefined) reminder.repeat = repeat;
  if (notes !== undefined) reminder.notes = notes;

  if (status !== undefined) {
    reminder.status = status;
    if (status === 'completed') {
      reminder.completedAt = new Date().toISOString();
    } else if (status === 'missed') {
      // Create caregiver alert for missed medicine/activity
      const patient = store.patients.get(reminder.patientId);
      if (patient && patient.caregiverIds.length > 0) {
        const newAlert: CaregiverAlert = {
          id: `alert-${Date.now()}`,
          caregiverId: patient.caregiverIds[0],
          patientId: patient.id,
          patientName: patient.name,
          type: 'missed_reminder',
          title: `Missed Reminder: ${reminder.title}`,
          message: `The scheduled ${reminder.type} reminder set for ${reminder.time} was not confirmed. Supportive contact recommended.`,
          severity: reminder.type === 'medicine' ? 'medium' : 'low',
          read: false,
          createdAt: new Date().toISOString(),
        };
        store.alerts.set(newAlert.id, newAlert);
      }
    }
  }

  store.reminders.set(id, reminder);
  return res.json({ success: true, reminder });
};

export const deleteReminder = (req: Request, res: Response) => {
  const { id } = req.params;
  if (!store.reminders.has(id)) {
    return res.status(404).json({ error: 'Reminder not found' });
  }

  store.reminders.delete(id);
  return res.json({ success: true, message: 'Reminder deleted' });
};
