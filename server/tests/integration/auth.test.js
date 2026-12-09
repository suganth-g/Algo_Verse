import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../../src/app.js';
import { signAccessToken, verifyAccessToken, hashToken } from '../../src/utils/tokens.js';

describe('AlgoVerse Auth & RBAC (Phase 05)', () => {
  it('rejects weak registration input with 400 VALIDATION_ERROR', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({
      fullName: 'A',
      email: 'not-an-email',
      password: 'weak',
      confirmPassword: 'mismatch',
      acceptTerms: false,
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('rejects unauthenticated access to GET /api/v1/auth/me with 401', async () => {
    const res = await request(app).get('/api/v1/auth/me');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('signs, verifies, and hashes tokens deterministically', () => {
    const token = signAccessToken({ sub: 'user_1', roles: ['STUDENT'], permissions: [] });
    const decoded = verifyAccessToken(token);
    expect(decoded.sub).toBe('user_1');
    expect(decoded.roles).toContain('STUDENT');
    expect(hashToken('sample')).toBe(hashToken('sample'));
  });
});
