# Learning API Endpoints (`/api/v1/learning`)

All endpoints require authentication (`Bearer <accessToken>`):
- `GET /roadmap`, `/courses`, `/courses/:courseId`, `/topics`, `/topics/:topicId`
- `GET /lessons/:lessonId`, `POST /lessons/:lessonId/complete`
- `GET /progress`, `GET /search`
- `GET /quizzes/:quizId`, `POST /quizzes/:quizId/attempts`
- `GET /bookmarks`, `POST /bookmarks`, `DELETE /bookmarks/:bookmarkId`
- `GET /notes`, `POST /notes`, `PATCH /notes/:noteId`, `DELETE /notes/:noteId`
