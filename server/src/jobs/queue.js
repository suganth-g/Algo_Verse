import { Queue } from 'bullmq';
import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';

let defaultQueue = null;

export function getQueue(name = 'algoverse-jobs') {
  if (!env.REDIS_URL) {
    logger.debug('REDIS_URL not configured; background queue disabled in Phase 03');
    return null;
  }
  if (!defaultQueue) {
    defaultQueue = new Queue(name, { connection: { url: env.REDIS_URL } });
  }
  return defaultQueue;
}
