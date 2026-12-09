# Quiz System

- Supports `SINGLE_CHOICE`, `MULTI_SELECT`, `TRUE_FALSE`, and `CODE_OUTPUT` questions.
- `GET /api/v1/learning/quizzes/:quizId` strips `isCorrect` and `explanation` so answers are never leaked to the browser before submission.
- `POST /api/v1/learning/quizzes/:quizId/attempts` scores answers server-side and saves `QuizAttempt` and `QuizAnswer` records.
