import { PrismaClient } from '@prisma/client';

// initialize Prisma Client
const prisma = new PrismaClient({
    log: ['query', 'error', 'warn'],
});

export default prisma;