import { Router } from 'express';
import { recordSession, getGameHistory } from '../controllers/gameController';

const router = Router();

router.post('/session', recordSession);
router.get('/history/:patientId', getGameHistory);

export default router;
