import express from 'express';
import { getServices, createService } from '../controllers/serviceController';
import { auth, authorize } from '../middleware/auth';

const router = express.Router();

router.get('/', getServices);
router.post('/', auth, authorize('admin'), createService);

export default router;
