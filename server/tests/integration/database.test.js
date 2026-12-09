import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../../src/app.js';
import { prisma } from '../../src/config/prisma.js';
import { checkDatabaseHealth } from '../../src/services/database.service.js';

describe('AlgoVerse Database Integration (Phase 04)', () => {
  it('initializes a reusable Prisma client singleton', () => {
    expect(prisma).toBeDefined();
    expect(typeof prisma.$connect).toBe('function');
    expect(typeof prisma.$disconnect).toBe('function');
  });

  it('reports database readiness safely without exposing credentials', async () => {
    const res = await request(app).get('/api/v1/health/ready');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(['connected', 'not_configured', 'unavailable']).toContain(res.body.data.checks.database);
    expect(JSON.stringify(res.body)).not.toContain('postgres://');
  });

  it('checkDatabaseHealth returns a valid status object', async () => {
    const health = await checkDatabaseHealth();
    expect(health).toHaveProperty('status');
    expect(['connected', 'not_configured', 'unavailable']).toContain(health.status);
  });
});
