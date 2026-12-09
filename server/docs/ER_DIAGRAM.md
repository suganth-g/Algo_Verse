# Entity Relationship Diagram

```mermaid
erDiagram
  User ||--o| UserProfile : has
  User ||--o{ UserRole : assigned
  Role ||--o{ UserRole : has
  User ||--o{ Submission : submits
  Problem ||--o{ Submission : receives
  Submission ||--o| ExecutionResult : produces
  Course ||--o{ CourseModule : contains
  CourseModule ||--o{ Topic : contains
  Topic ||--o{ SubTopic : contains
  SubTopic ||--o{ Lesson : contains
  User ||--o{ XPTransaction : earns
  Contest ||--o{ ContestParticipant : has
  User ||--o{ AIConversation : starts
  AIConversation ||--o{ AIChatMessage : contains
```
