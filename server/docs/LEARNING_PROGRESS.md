# Learning Progress Rules

- Completing a lesson inserts a `LessonCompletion` record for `req.user.sub` inside a database transaction.
- `TopicProgress.percentDone` is calculated from `(completed published lessons in topic / total published lessons in topic) * 100`.
- `DailyActivity` increments `lessonsDone` and `minutesSpent` for the current UTC date.
