import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// 1. Extend the Express Request to include our User payload
export interface AuthRequest extends Request {
    user?: any; 
}

// 2. The Middleware Function
export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction): void => {
    try {
        // Step A: Grab the Authorization header
        // It looks like: "Bearer eyJhbGciOiJIUzI1NiIs..."
        const authHeader = req.header('Authorization');

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
             res.status(401).json({ error: 'Access denied. No token provided.' });
             return;
        }

        // Step B: Extract just the token part (strip the "Bearer " word)
        const token = authHeader.replace('Bearer ', '');

        // Step C: Verify the Token against our secret signature
        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET missing');
        }

        const decodedPayload = jwt.verify(token, process.env.JWT_SECRET);

        // Step D: The Token is valid! Attach the user info to the request object
        req.user = decodedPayload;

        // Step E: Pass control to the actual Route (The Door Opens)
        next();

    } catch (error: any) {
         res.status(401).json({ error: 'Invalid or expired token.' });
    }
};