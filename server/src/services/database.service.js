import { prisma } from '../config/prisma.js';
import { logger } from '../utils/logger.js';

export async function connectDatabase() {
  if (!process.env.DATABASE_URL) {
    logger.warn('DATABASE_URL not set; skipping PostgreSQL connection');
    return false;
  }
  await prisma.$connect();
  logger.info('PostgreSQL connected via Prisma');
  return true;
}

export async function disconnectDatabase() {
  await prisma.$disconnect();
  logger.info('PostgreSQL disconnected');
}

export async function checkDatabaseHealth() {
  if (!process.env.DATABASE_URL) {
    return { status: 'not_configured' };
  }
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { status: 'connected' };
  } catch {
    return { status: 'unavailable' };
  }
}
