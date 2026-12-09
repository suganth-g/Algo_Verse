# Database Migrations & Backups

- **Create migration**: `npx prisma migrate dev --name <name>`
- **Production deploy**: `npx prisma migrate deploy`
- **Backup**: `pg_dump -Fc "$DATABASE_URL" > backup.dump`
- **Restore**: `pg_restore -d "$DATABASE_URL" backup.dump`
