# Local PostgreSQL Setup

1. Install PostgreSQL 16+ locally or run via Docker:
   `docker run --name algoverse-pg -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=algoverse_dev -p 5432:5432 -d postgres:16`
2. Copy `server/.env.example` to `server/.env` and set `DATABASE_URL`.
3. Run `npx prisma migrate dev --name init` inside `server/`.
4. Run `node prisma/seed.js` to populate development sample data.
