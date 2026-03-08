import { Router } from 'express';
import { registerAdmin, login } from '../controllers/auth.controller';

const router = Router();

// Endpoint: POST http://localhost:4000/api/auth/register
router.post('/register', registerAdmin);

// Endpoint: POST http://localhost:4000/api/auth/login
router.post('/login', login);

export default router;