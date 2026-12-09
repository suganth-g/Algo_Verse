import { env } from '../config/env.js';
import { getDatabaseReadiness } from '../repositories/health.repository.js';

export function getHealthStatus() {
  return {
    status: 'ok',
    application: 'AlgoVerse API',
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
    uptime: Math.floor(process.uptime()),
  };
}

export async function getReadinessStatus() {
  const db = await getDatabaseReadiness();
  return {
    ready: true,
    checks: {
      server: 'up',
      database: db.status,
    },
    timestamp: new Date().toISOString(),
  };
}
