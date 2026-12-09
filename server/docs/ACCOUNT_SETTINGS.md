# Account Settings & Data Retention
- **Appearance**: Persists Light, Dark, or System preference both locally and in `UserProfile.themePreference`.
- **Privacy**: Controls `isPublic`, `showActivity`, and `showAchievements`.
- **Security**: Lists active `RefreshToken` sessions and revokes individual or all sessions.
- **Account Deletion**: Requires explicit `"DELETE MY ACCOUNT"` confirmation, marks `isActive = false`, sets `deletedAt`, and revokes all active refresh tokens.
