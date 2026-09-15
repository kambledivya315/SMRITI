import { Router } from 'express';
import { getProfile, updateProfile, listDemoUsers } from '../controllers/authController';

const router = Router();

router.get('/profile', getProfile);
router.post('/profile', updateProfile);
router.get('/demo-users', listDemoUsers);

export default router;
