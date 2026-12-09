import path from 'node:path';
import { fileURLToPath } from 'node:url';
import swaggerJsdoc from 'swagger-jsdoc';
import { env } from './env.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'AlgoVerse API',
      version: '1.0.0',
      description: 'AlgoVerse Backend Foundation & REST API',
    },
    servers: [
      {
        url: `http://localhost:${env.PORT}${env.API_PREFIX}`,
        description: 'API Server',
      },
    ],
  },
  apis: [path.resolve(__dirname, '../routes/*.js')],
};

export const swaggerSpec = swaggerJsdoc(options);
