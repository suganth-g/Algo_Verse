# Student Dashboard Architecture
- Protected by `ProtectedRoute` on the frontend and `authenticate` middleware on the backend.
- Fetches real database-backed statistics (`UserStatistics`, `UserStreak`, `LearningProgress`, `UserGoal`, `Submission`, `UserAchievement`, `DailyActivity`).
- Displays `DashboardSkeleton` during loading and clean empty states for new users without inventing fake metrics.
