import { Router, Response } from 'express';
import { registerAdmin, login } from '../controllers/auth.controller';
import { requireAuth, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// Endpoint: POST http://localhost:4000/api/auth/register
router.post('/register', registerAdmin);

// Endpoint: POST http://localhost:4000/api/auth/login
router.post('/login', login);

// Get my own profile -> GET http://localhost:4000/api/auth/me
router.get('/me', requireAuth, (req: AuthRequest, res: Response<any>) => {
    // Because requireAuth passed, req.user now safely holds the pharmacist's data
    res.status(200).json({
        message: 'Welcome to the Vuzima Command Center',
        yourData: req.user
    });
});

export default router;