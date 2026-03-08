import { Request, Response } from 'express';
import prisma from '../config/db';
import { AuthRequest } from '../middleware/auth.middleware'; // Import our custom request type

// ==========================================
// 1. ADD A SUPPLIER
// ==========================================
export const addSupplier = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { name, contact_info } = req.body;

        if (!name) {
            res.status(400).json({ error: 'Supplier name is required' });
            return;
        }

        const supplier = await prisma.supplier.create({
            data: { name, contact_info }
        });

        res.status(201).json({ message: 'Supplier added', supplier });
    } catch (error: any) {
        console.error("Supplier Creation Error:", error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// ==========================================
// 2. ADD A MASTER DRUG PRODUCT
// ==========================================
export const addDrug = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        // As defined in your PRD (Section 4)
        const { brand_name, generic_name, cost_price, selling_price, supplier_id } = req.body;

        // Basic Validation
        if (!brand_name || !generic_name || !cost_price || !selling_price || !supplier_id) {
            res.status(400).json({ error: 'Missing required drug details.' });
            return;
        }

        // Validate the supplier actually exists first to prevent a hard DB crash
        const supplierExists = await prisma.supplier.findUnique({
            where: { id: supplier_id }
        });

        if (!supplierExists) {
            res.status(404).json({ error: 'Supplier not found. Please create the supplier first.' });
            return;
        }

        // Write the Drug to the DB
        const drug = await prisma.drug.create({
            data: {
                brand_name,
                generic_name,
                cost_price,    // Prisma safely translates this to Postgres Decimal
                selling_price, // Prisma safely translates this to Postgres Decimal
                supplier_id    // Linking the Foreign Key
            }
        });

        res.status(201).json({ message: 'Drug catalog updated', drug });
    } catch (error: any) {
        console.error("Drug Creation Error:", error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// ==========================================
// 3. GET ALL DRUGS (With Supplier Info)
// ==========================================
export const getDrugs = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        // Fetch all drugs and ask Prisma to automatically pull the connected supplier name!
        const drugs = await prisma.drug.findMany({
            include: {
                supplier: true // The Magic of Relational ORMs
            }
        });

        res.status(200).json(drugs);
    } catch (error: any) {
        res.status(500).json({ error: 'Internal server error' });
    }
};