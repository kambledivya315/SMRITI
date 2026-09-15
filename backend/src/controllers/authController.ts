import { Request, Response } from 'express';
import { store } from '../services/store';

export const getProfile = (req: Request, res: Response) => {
  const userId = (req.query.userId as string) || (req.headers['x-user-id'] as string) || 'patient-anita-101';
  const user = store.users.get(userId);

  if (!user) {
    return res.status(404).json({ error: 'User profile not found' });
  }

  return res.json({ profile: user });
};

export const updateProfile = (req: Request, res: Response) => {
  const { id, name, language, phone } = req.body;
  const user = store.users.get(id);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  if (name) user.name = name;
  if (language) user.language = language;
  if (phone) user.phone = phone;

  store.users.set(id, user);
  return res.json({ success: true, profile: user });
};

export const listDemoUsers = (req: Request, res: Response) => {
  return res.json({
    users: Array.from(store.users.values())
  });
};
