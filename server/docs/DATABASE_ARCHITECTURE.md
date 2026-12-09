# Database Architecture

AlgoVerse uses **PostgreSQL** with **Prisma ORM** following a clean layered architecture:

`Routes → Controllers → Services → Repositories → Prisma → PostgreSQL`

## Key Design Decisions
- **Normalized Relational Schema**: 11 domain modules (User Management, Learning, Coding Platform, Progress, Notes/Bookmarks, Gamification, Contests, Community, Notifications, AI Assistant, Platform Settings).
- **Singleton Prisma Client**: Initialized once in `src/config/prisma.js` to prevent connection pool exhaustion in development.
- **Auditable XP**: `XPTransaction` records every XP change rather than relying solely on a mutable counter.
- **Security**: No plaintext passwords, no API keys in database tables, UTC timestamps, and explicit `Cascade`/`Restrict` rules.
