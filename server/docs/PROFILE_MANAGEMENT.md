# Profile Management & Privacy
- **Private Profile**: `GET /api/v1/profile/me`, `PATCH /api/v1/profile/me`, `POST /api/v1/profile/avatar`, `PATCH /api/v1/profile/privacy`.
- **Public Profile**: `GET /api/v1/profile/:username` exposes only public fields (`fullName`, `bio`, `skills`, `preferredLanguages`, social links, optional activity/achievements) and never exposes email, password hashes, or tokens.
- Users cannot modify roles or privileges via profile APIs.
