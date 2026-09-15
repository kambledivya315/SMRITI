import { Router } from 'express';
import authRoutes from './authRoutes';
import patientRoutes from './patientRoutes';
import gameRoutes from './gameRoutes';
import reminderRoutes from './reminderRoutes';
import alertRoutes from './alertRoutes';
import aiRoutes from './aiRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/patients', patientRoutes);
router.use('/games', gameRoutes);
router.use('/reminders', reminderRoutes);
router.use('/alerts', alertRoutes);
router.use('/ai', aiRoutes);

router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    platform: 'SMRITI Cognitive Care Backend',
    version: '1.0.0',
    disclaimer: 'Non-diagnostic supportive cognitive platform',
  });
});

export default router;
