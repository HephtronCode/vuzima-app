import { Response } from 'express';
import prisma from '../config/db';
import { redisClient } from '../config/redis';
import { AuthRequest } from '../middleware/auth.middleware';

export const getDashboardSummary = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        // ------------------------------------------
        // 1. THE REDIS SPEED-CHECK (Cache-Aside)
        // ------------------------------------------
        const cachedSummary = await redisClient.get('vuzima_dashboard_summary');
        
        if (cachedSummary) {
            // We found it! Serve it immediately. Bypass PostgreSQL entirely.
            console.log("⚡ SPEED: Served from Redis Cache");
            res.status(200).json(JSON.parse(cachedSummary));
            return;
        }

        console.log("🗄️ MISS: Calculating heavy data from PostgreSQL...");

        // ------------------------------------------
        // 2. THE HEAVY LIFTING (If Cache Missed)
        // ------------------------------------------
        
        // Find everything on the shelf and get its base cost
        const allStock = await prisma.inventoryItem.findMany({
            where: { quantity_on_hand: { gt: 0 } },
            include: { drug: true }
        });

        let totalValue = 0;
        let totalItems = 0;

        // Perform the aggregation math
        allStock.forEach(item => {
            // Prisma stores Decimals. We convert them to standard numbers for JSON math
            const cost = Number(item.drug.cost_price);
            totalValue += (cost * item.quantity_on_hand);
            totalItems += item.quantity_on_hand;
        });

        const dashboardData = {
            total_stock_value: parseFloat(totalValue.toFixed(2)),
            total_items_in_pharmacy: totalItems,
            low_stock_alerts: 0, // Placeholder for our Predictive engine later!
            last_calculated: new Date().toISOString()
        };

        // ------------------------------------------
        // 3. STORE IT FOR THE FUTURE
        // ------------------------------------------
        
        // Save to Redis and set it to expire in 300 seconds (5 Minutes)
        // If they ask again in 2 minutes, it will be instantaneous.
        await redisClient.setEx('vuzima_dashboard_summary', 300, JSON.stringify(dashboardData));

        res.status(200).json(dashboardData);

    } catch (error: any) {
        console.error("Dashboard Error:", error);
        res.status(500).json({ error: 'Failed to aggregate dashboard metrics' });
    }
};