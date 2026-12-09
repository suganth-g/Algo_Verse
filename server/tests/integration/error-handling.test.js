import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../../src/app.js';
import { authRepository } from '../../src/repositories/auth.repository.js';

describe('AlgoVerse Production Error Handling & CORS Fixes', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('returns 200 metadata for GET /api/v1', async () => {
    const res = await request(app).get('/api/v1');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.version).toBe('v1');
  });

  it('maps PrismaClientInitializationError to 503 DATABASE_UNAVAILABLE instead of 500', async () => {
    const err = new Error('Environment variable not found: DATABASE_URL.');
    err.name = 'PrismaClientInitializationError';
    vi.spyOn(authRepository, 'findUserByEmail').mockRejectedValue(err);

    const res = await request(app).post('/api/v1/auth/login').send({
      email: 'student@algoverse.local',
      password: 'Password123',
    });

    expect(res.status).toBe(503);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('DATABASE_UNAVAILABLE');
  });

  it('returns 403 CORS_FORBIDDEN for disallowed origins instead of 500', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .set('Origin', 'https://untrusted-origin.example.com')
      .send({ email: 'a@b.com', password: 'Password123' });

    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('CORS_FORBIDDEN');
  });

  it('allows Vite preview origin http://localhost:4173', async () => {
    const res = await request(app)
      .get('/api/v1/health')
      .set('Origin', 'http://localhost:4173');

    expect(res.status).toBe(200);
    expect(res.headers['access-control-allow-origin']).toBe('http://localhost:4173');
  });
});
