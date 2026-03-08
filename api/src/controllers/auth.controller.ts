import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import prisma from '../config/db';
import jwt from 'jsonwebtoken';



// Register a new Admin
export const registerAdmin = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;

        // validation
        if (!email || !password) {
            res.status(400).json({ error: 'Email and password are required' });
            return;
        }

        // Security check (if user exist)
        // Prisma prevents injection attacks automatically
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            res.status(400).json({ error: 'User with this email already exists' });
            return;
        }

        // Security Check (Password Hashing)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create the new admin user
        const newUser = await prisma.user.create({
            data: {
                email,
                password_hash: hashedPassword,
                role: 'admin'
            }
        });

        res.status(201).json({
            message: 'Pharmacy Admin registered successfully',
            user: {
                id: newUser.id,
                email: newUser.email,
                role: newUser.role,
                created_at: newUser.created_at
            }
        });
    } catch (error: any) {
        console.error("Registration Error:", error);
        res.status(500).json({ error: 'An error occurred during registration' });
    }
};

export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;

        // 1. Validation
        if (!email || !password) {
            res.status(400).json({ error: 'Email and password are required' });
            return;
        }

        // 2. Look for the user in the Database
        const user = await prisma.user.findUnique({
            where: { email }
        });

        // 3. Security: We don't reveal if the email was wrong or the password was wrong. 
        // We give a generic "Invalid credentials" to prevent account scanning.
        if (!user) {
            res.status(401).json({ error: 'Invalid credentials' });
            return;
        }

        // 4. Verify Password (bcrypt automatically extracts the salt from the hash to compare)
        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
        if (!isPasswordValid) {
            res.status(401).json({ error: 'Invalid credentials' });
            return;
        }

        // 5. The Secret exists?
        if (!process.env.JWT_SECRET) {
            throw new Error("Critical System Error: JWT_SECRET is missing from environment.");
        }

        // 6. Mint the JWT
        // We cast the SECRET as a string, and use a strict literal for expiresIn.
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role }, 
            process.env.JWT_SECRET as string,                    
            { expiresIn: '1d' }                                  
        );

        // 7. Send Response (Matches your Technical Documentation MVP)
        res.status(200).json({
            token: token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role
            }
        });

    } catch (error: any) {
        console.error("Login Error: ", error);
        res.status(500).json({ error: 'Internal server error' });
    }
};