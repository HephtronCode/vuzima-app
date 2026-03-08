import { Router } from 'express';
// 1. We import our original Catalog functions
import { addSupplier, addDrug, getDrugs } from '../controllers/inventory.controller';
// 2. We import our NEW Stock Ledger functions
import { receiveStock, getInventory } from '../controllers/stock.controller';
import { requireAuth } from '../middleware/auth.middleware';

const router = Router();

// All these routes require a valid JWT Token!

// ------------------------------
// CATALOG MODULE
// ------------------------------
router.post('/suppliers', requireAuth, addSupplier);
router.post('/drugs', requireAuth, addDrug);
router.get('/drugs', requireAuth, getDrugs);

// ------------------------------
// WAREHOUSE / INVENTORY MODULE
// ------------------------------
// Retrieve full list of batches on shelves (PRD Requirement: GET /inventory)
router.get('/', requireAuth, getInventory);

// Receive new stock shipment from truck (Combines PRD logic for atomicity)
router.post('/receive', requireAuth, receiveStock);

export default router;