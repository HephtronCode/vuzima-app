import { createClient } from 'redis';

// Vuzima Cache Engine
// Matches the Docker compose port (6379)
export const redisClient = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

redisClient.on('error', (err) => console.error('🔴 Redis Client Error:', err));
redisClient.on('ready', () => console.log('⚡ Redis Cache Engine Online.'));

// We must explicitly connect when the server starts
export const connectRedis = async () => {
    try {
        await redisClient.connect();
    } catch (err) {
        console.error('Failed to connect to Redis:', err);
    }
};