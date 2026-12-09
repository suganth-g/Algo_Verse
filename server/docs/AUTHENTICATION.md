# Authentication Architecture
- **Registration**: Validates input with Zod, hashes password with `bcryptjs` (cost 12), creates `User` + `UserProfile` + `STUDENT` role in a Prisma transaction, and queues an email verification token (SHA-256 hashed in DB).
- **Login**: Verifies password hash, updates `lastLoginAt`, issues short-lived JWT access token + HttpOnly `SameSite=Lax` refresh cookie.
