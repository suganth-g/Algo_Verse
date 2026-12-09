import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import pinoHttp from 'pino-http';
import swaggerUi from 'swagger-ui-express';
import { env } from './config/env.js';
import { corsOptions } from './config/cors.js';
import { securityMiddleware } from './config/security.js';
import { swaggerSpec } from './config/swagger.js';
import { logger } from './utils/logger.js';
import { requestIdMiddleware } from './middleware/requestId.middleware.js';
import { apiRateLimiter } from './middleware/rateLimit.middleware.js';
import { notFoundMiddleware } from './middleware/notFound.middleware.js';
import { errorMiddleware } from './middleware/error.middleware.js';
import apiRoutes from './routes/index.routes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.set('trust proxy', 1);

app.use(requestIdMiddleware);
app.use(securityMiddleware);
app.use(cors(corsOptions));
app.use(compression());
app.use(cookieParser());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(pinoHttp({ logger }));
app.use(apiRateLimiter);

app.use('/uploads', express.static(path.resolve(__dirname, '../uploads')));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'AlgoVerse API Server',
    data: { version: 'v1', api: env.API_PREFIX, docs: '/api-docs', health: `${env.API_PREFIX}/health` },
    meta: null,
  });
});
app.get(env.API_PREFIX, (_req, res) => {
  res.json({
    success: true,
    message: 'AlgoVerse API',
    data: { version: 'v1', docs: '/api-docs', health: `${env.API_PREFIX}/health` },
    meta: null,
  });
});
app.use(env.API_PREFIX, apiRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
