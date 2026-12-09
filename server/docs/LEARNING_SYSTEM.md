# Learning System Architecture

Hierarchy in PostgreSQL / Prisma:
`LearningPath -> Course -> CourseModule -> Topic -> SubTopic -> Lesson -> LessonResource / Quiz`

- Content lifecycle uses `ContentStatus` (`DRAFT`, `PUBLISHED`, `ARCHIVED`).
- Students can only retrieve `PUBLISHED` lessons; `DRAFT` lessons return `403 UNPUBLISHED_CONTENT` for non-admin/non-instructor accounts.
