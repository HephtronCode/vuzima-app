import { Router } from 'express';
import { registerAdmin } from '../controllers/auth.controller';

const router = Router();

// Endpoint: POST http://localhost:4000/api/auth/register
router.post('/register', registerAdmin);

export default router;