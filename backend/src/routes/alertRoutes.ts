import { Router } from 'express';
import {
  getAlertsByCaregiver,
  createAlert,
  markAlertRead,
} from '../controllers/alertController';

const router = Router();

router.get('/:caregiverId', getAlertsByCaregiver);
router.post('/', createAlert);
router.put('/:id/read', markAlertRead);

export default router;
