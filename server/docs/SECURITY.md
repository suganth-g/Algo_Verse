# Security Measures
- `bcryptjs` password hashing, separate `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET`, HttpOnly refresh cookies, `helmet`, `cors` allowlist, `express-rate-limit` on auth endpoints, and Pino log redaction.
