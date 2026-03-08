import authroutes from './routes/auth.routes';
import express, { Request, Response } from 'express';
import type { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import hpp from 'hpp';
import morgan from 'morgan';
import path = require('node:path');
import inventoryRoutes from './routes/inventory.routes';
import dashboardRoutes from './routes/dashboard.routes';


const app: Application = express();

// Middlewares
app.use(morgan('dev')); // allows us to log requests to the console

app.use(helmet()); // helps secure our app by setting various HTTP headers

app.use(cors()); // enables CORS (Cross-Origin Resource Sharing) for all routes

app.use(express.json({ limit: '10kb' })); // limits the size of the request body

app.use(hpp()); // protects against HTTP Parameter Pollution attacks

// Routes
app.use('/api/auth', authroutes);
app.use('/api', inventoryRoutes); // Maps to /api/drugs and /api/suppliers
app.use('/api/dashboard', dashboardRoutes); // Maps to /api/dashboard/summary

app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        system: 'Vuzima Pharmacy OS',
        status: 'API is running',
        Market: 'Pharmacy Management System for Africa',
        timestamp: new Date().toISOString()
    })
});

// 404 Handler for undefined routes
app.all(/.*/, (req: Request, res: Response) => {
    res.status(404).json({
        error: 'Resource not found',
        path: req.originalUrl
    });
});


export default app;
