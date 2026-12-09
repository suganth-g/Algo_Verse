import { Router } from 'express';
import { healthCheck, readinessCheck } from '../controllers/health.controller.js';
import { validate } from '../middleware/validation.middleware.js';
import { healthQuerySchema } from '../validators/health.validator.js';

const router = Router();

/**
 * @openapi
 * /health:
 *   get:
 *     summary: Health check
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Service is healthy
 */
router.get('/', validate(healthQuerySchema, 'query'), healthCheck);

/**
 * @openapi
 * /health/ready:
 *   get:
 *     summary: Readiness check
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Service is ready
 */
router.get('/ready', readinessCheck);

export default router;
