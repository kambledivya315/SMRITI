import { Request, Response } from 'express';
import { store } from '../services/store';
import { CaregiverAlert } from '../types';

export const getAlertsByCaregiver = (req: Request, res: Response) => {
  const { caregiverId } = req.params;

  const alerts = Array.from(store.alerts.values())
    .filter(a => a.caregiverId === caregiverId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return res.json({ alerts });
};

export const createAlert = (req: Request, res: Response) => {
  const { caregiverId, patientId, type, title, message, severity } = req.body;

  if (!caregiverId || !patientId || !title || !message) {
    return res.status(400).json({ error: 'Missing required alert fields' });
  }

  const patient = store.patients.get(patientId);

  const newAlert: CaregiverAlert = {
    id: `alert-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    caregiverId,
    patientId,
    patientName: patient ? patient.name : 'Assigned Patient',
    type: type || 'attention_recommended',
    title,
    message,
    severity: severity || 'low',
    read: false,
    createdAt: new Date().toISOString(),
  };

  store.alerts.set(newAlert.id, newAlert);
  return res.status(201).json({ success: true, alert: newAlert });
};

export const markAlertRead = (req: Request, res: Response) => {
  const { id } = req.params;
  const alert = store.alerts.get(id);

  if (!alert) {
    return res.status(404).json({ error: 'Alert not found' });
  }

  alert.read = true;
  store.alerts.set(id, alert);

  return res.json({ success: true, alert });
};
