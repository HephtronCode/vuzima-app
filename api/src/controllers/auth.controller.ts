import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import prisma from '../config/db';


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