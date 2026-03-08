import dotenv from 'dotenv';
import app from './app';
import { connectRedis } from './config/redis'; // 👈 1. IMPORT THIS

dotenv.config();

const PORT = process.env.PORT || 4000;

// 2. BOOTSTRAP CACHE, THEN START SERVER
connectRedis().then(() => {
    const server = app.listen(PORT, () => {
        console.log(`
        ################################################
        🇬🇭 VUZIMA API LISTENING ON PORT: ${PORT} 🇬🇭
        ################################################
        `);
    });

    process.on('unhandledRejection', (err: Error) => {
        console.log('UNHANDLED REJECTION! 💥 Shutting down...');
        console.log(err.name, err.message);
        server.close(() => {
            process.exit(1);
        });
    });
});