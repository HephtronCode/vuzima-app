import { Response } from 'express';
import prisma from '../config/db';
import { AuthRequest } from '../middleware/auth.middleware';

// ==========================================
// 1. RECEIVE NEW STOCK (The "First Movement")
// ==========================================
export const receiveStock = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { drug_id, batch_number, expiry_date, initial_quantity } = req.body;

        // Ensure user is authenticated
        if (!req.user || !req.user.id) {
            res.status(401).json({ error: 'Unauthorized Action' });
            return;
        }

        const user_id = req.user.id;

        // Validation
        if (!drug_id || !batch_number || !expiry_date || initial_quantity === undefined) {
            res.status(400).json({ error: 'Missing batch details.' });
            return;
        }

        // 🛡️ THE PRISMA TRANSACTION (All or Nothing)
        const result = await prisma.$transaction(async (tx) => {
            
            // 1. Create the Batch on the shelf
            const newBatch = await tx.inventoryItem.create({
                data: {
                    drug_id,
                    batch_number,
                    expiry_date: new Date(expiry_date), // Convert string to Date
                    quantity_on_hand: initial_quantity
                }
            });

            // 2. Create the immutable paper trail (Stock Movement)
            const movement = await tx.stockMovement.create({
                data: {
                    movement_type: 'adjustment',    // Using 'adjustment' for the initial receive
                    quantity_changed: initial_quantity, 
                    inventory_item_id: newBatch.id, // Linking to the batch we just made!
                    user_id: user_id                // Who checked the truck in? You.
                }
            });

            return { newBatch, movement };
        });

        // If the code reaches here, BOTH inserts succeeded.
        res.status(201).json({ 
            message: 'Stock received and ledger updated securely.', 
            data: result 
        });

    } catch (error: any) {
        console.error("Ledger Transaction Error:", error);
        res.status(500).json({ error: 'Critical database failure.' });
    }
};

// ==========================================
// 2. VIEW ALL INVENTORY ON SHELVES (Dashboard Data)
// ==========================================
export const getInventory = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const inventory = await prisma.inventoryItem.findMany({
            where: { quantity_on_hand: { gt: 0 } }, // Only show items actually in stock
            include: {
                drug: {
                    include: { supplier: true } // Fetch Drug details AND Supplier details!
                }
            }
        });

        res.status(200).json(inventory);
    } catch (error: any) {
        res.status(500).json({ error: 'Internal server error' });
    }
};