import { Router } from 'express';
import { getDashboardSummary } from '../controllers/dashboard.controller';
import { requireAuth } from '../middleware/auth.middleware';

const router = Router();

// /api/dashboard/summary
router.get('/summary', requireAuth, getDashboardSummary);

export default router;