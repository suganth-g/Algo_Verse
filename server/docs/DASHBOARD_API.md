# Phase 06 Dashboard, Profile, Notifications & Settings APIs
Base URL: `/api/v1`
- `GET /dashboard/overview`, `/statistics`, `/recent-activity`, `/activity-calendar`, `/learning-overview`, `/coding-overview`, `/achievements`, `/goals`
- `PUT /dashboard/goals`
- `GET /profile/me`, `PATCH /profile/me`, `POST /profile/avatar`, `PATCH /profile/privacy`, `GET /profile/:username`
- `GET /notifications`, `PATCH /notifications/:notificationId/read`, `PATCH /notifications/read-all`
- `GET /settings/preferences`, `PATCH /settings/preferences`, `GET /settings/sessions`, `DELETE /settings/sessions/:sessionId`, `DELETE /settings/account`
