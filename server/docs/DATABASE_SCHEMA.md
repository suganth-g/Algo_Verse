# Database Schema Summary

Defined in `server/prisma/schema.prisma`:
- **User Management**: `User`, `UserProfile`, `Role`, `Permission`, `UserRole`, `RolePermission`, `RefreshToken`
- **Learning**: `LearningPath`, `Course`, `CourseModule`, `Topic`, `SubTopic`, `Lesson`, `LessonResource`, `Quiz`, `QuizQuestion`, `QuizOption`, `QuizAttempt`, `QuizAnswer`
- **Coding Platform**: `ProblemCategory`, `ProblemTag`, `Problem`, `ProblemTestCase`, `ProblemHint`, `ProblemSolution`, `Submission`, `ExecutionResult`
- **Progress**: `LearningProgress`, `TopicProgress`, `DailyActivity`, `UserStreak`, `UserGoal`, `UserStatistics`
- **Notes & Bookmarks**: `UserNote`, `Bookmark`
- **Gamification**: `XPTransaction`, `Achievement`, `UserAchievement`, `LeaderboardSnapshot`
- **Contests**: `Contest`, `ContestProblem`, `ContestParticipant`, `ContestSubmission`
- **Community**: `Discussion`, `Comment`, `DiscussionLike`, `CommentLike`, `ContentReport`
- **Notifications**: `Notification`, `NotificationPreference`
- **AI Assistant**: `AIConversation`, `AIChatMessage`, `AIUsage`
- **Platform**: `PlatformSetting`, `AdminAuditLog`
