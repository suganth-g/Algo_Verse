# Authorization & RBAC
- Roles: `STUDENT`, `INSTRUCTOR`, `ADMIN`.
- Middleware in `src/middleware/auth.middleware.js`: `authenticate`, `requireRole(...roles)`, `requirePermission(...perms)`.
- Backend enforces all role/permission checks; frontend `ProtectedRoute` is for UX routing only.
