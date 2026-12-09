import app from './app.js';
import { env } from './config/env.js';
import { logger } from './utils/logger.js';
import { connectDatabase, disconnectDatabase } from './services/database.service.js';

if (!env.DATABASE_URL) {
  logger.warn('DATABASE_URL is not configured. Database-backed routes will return 503 DATABASE_UNAVAILABLE.');
}
if (env.NODE_ENV === 'production' && env.JWT_ACCESS_SECRET.startsWith('dev_')) {
  logger.warn('Default JWT secrets detected in production mode. Set JWT_ACCESS_SECRET and JWT_REFRESH_SECRET.');
}

const server = app.listen(env.PORT, async () => {
  logger.info(
    `AlgoVerse API running in ${env.NODE_ENV} mode on http://localhost:${env.PORT}${env.API_PREFIX}`
  );
  logger.info(`Swagger docs available at http://localhost:${env.PORT}/api-docs`);
  await connectDatabase().catch((err) => {
    logger.error({ name: err.name, code: err.code }, 'Initial PostgreSQL connection failed');
  });
});

function shutdown(signal) {
  logger.info(`${signal} received. Shutting down gracefully...`);
  server.close(async () => {
    await disconnectDatabase().catch(() => {});
    logger.info('HTTP server closed.');
    process.exit(0);
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

process.on('unhandledRejection', (reason) => {
  logger.error({ reason }, 'Unhandled Promise Rejection');
});

process.on('uncaughtException', (err) => {
  logger.fatal({ err }, 'Uncaught Exception');
  process.exit(1);
});
