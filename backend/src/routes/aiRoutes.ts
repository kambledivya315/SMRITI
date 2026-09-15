import { Router } from 'express';
import { recommendDifficulty, recommendActivity } from '../controllers/aiController';

const router = Router();

router.post('/recommend-difficulty', recommendDifficulty);
router.post('/recommend-activity', recommendActivity);

export default router;
