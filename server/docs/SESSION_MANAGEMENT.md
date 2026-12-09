# Session Management
- Refresh tokens are stored as SHA-256 hashes in `RefreshToken` with `familyId`, `userAgent`, and `lastActiveAt`.
- Rotating a refresh token revokes the previous token. Reusing a revoked token revokes the entire `familyId`.
- Users can list active sessions (`GET /api/v1/auth/sessions`), revoke one (`DELETE /api/v1/auth/sessions/:sessionId`), or revoke all (`POST /api/v1/auth/logout-all`).
