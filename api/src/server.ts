import dotenv from 'dotenv';
import app from './app';


// load environment variables from .env file
dotenv.config();

const PORT = process.env.PORT || 4000; // Default to port 4000 if PORT is not set in environment variables

const server = app.listen(PORT, () => {
    console.log(`
    ################################################
    🇬🇭 VUZIMA API LISTENING ON PORT: ${PORT} 🇬🇭
    ################################################
    `);
});

// Crash Landing Handler in case something goes wrong
process.on('unhandledRejection', (err: Error) => {
    console.log('UNHANDLED REJECTION! 💥 Shutting down...');
    console.log(err.name, err.message);
    server.close(() => {
        process.exit(1);
    });
})