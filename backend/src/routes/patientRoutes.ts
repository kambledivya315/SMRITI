import { Router } from 'express';
import { getPatients, getPatientById, getPatientProgress } from '../controllers/patientController';

const router = Router();

router.get('/', getPatients);
router.get('/:id', getPatientById);
router.get('/:id/progress', getPatientProgress);

export default router;
