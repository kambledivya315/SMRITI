import { Router } from 'express';
import {
  getRemindersByPatient,
  createReminder,
  updateReminder,
  deleteReminder,
} from '../controllers/reminderController';

const router = Router();

router.get('/:patientId', getRemindersByPatient);
router.post('/', createReminder);
router.put('/:id', updateReminder);
router.delete('/:id', deleteReminder);

export default router;
