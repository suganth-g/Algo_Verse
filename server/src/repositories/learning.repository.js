import { prisma } from '../config/prisma.js';

export const learningRepository = {
  getCourses() {
    return prisma.course.findMany({
      where: { isPublished: true },
      include: { learningPath: { select: { id: true, slug: true, title: true } } },
      orderBy: { createdAt: 'asc' },
    });
  },

  getCourseById(courseId) {
    return prisma.course.findFirst({
      where: { OR: [{ id: courseId }, { slug: courseId }], isPublished: true },
      include: {
        modules: {
          orderBy: { order: 'asc' },
          include: {
            topics: {
              where: { status: 'PUBLISHED' },
              orderBy: { order: 'asc' },
            },
          },
        },
      },
    });
  },

  getRoadmapTopics() {
    return prisma.topic.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { order: 'asc' },
      include: {
        subTopics: {
          orderBy: { order: 'asc' },
          include: {
            lessons: {
              where: { status: 'PUBLISHED' },
              orderBy: { order: 'asc' },
              select: { id: true, slug: true, title: true, durationM: true, status: true },
            },
          },
        },
      },
    });
  },

  getTopicByIdOrSlug(topicId) {
    return prisma.topic.findFirst({
      where: { OR: [{ id: topicId }, { slug: topicId }], status: 'PUBLISHED' },
      include: {
        module: { select: { id: true, courseId: true, title: true } },
        subTopics: {
          orderBy: { order: 'asc' },
          include: {
            lessons: {
              where: { status: { in: ['PUBLISHED', 'DRAFT'] } },
              orderBy: { order: 'asc' },
              select: { id: true, slug: true, title: true, durationM: true, status: true, order: true },
            },
          },
        },
      },
    });
  },

  getLessonByIdOrSlug(lessonId) {
    return prisma.lesson.findFirst({
      where: { OR: [{ id: lessonId }, { slug: lessonId }] },
      include: {
        subTopic: {
          include: {
            topic: { select: { id: true, slug: true, title: true, moduleId: true, status: true } },
          },
        },
        resources: true,
        quizzes: { select: { id: true, title: true } },
      },
    });
  },

  async completeLesson(userId, lesson) {
    const topicId = lesson.subTopic.topic.id;
    return prisma.$transaction(async (tx) => {
      await tx.lessonCompletion.upsert({
        where: { userId_lessonId: { userId, lessonId: lesson.id } },
        update: {},
        create: { userId, lessonId: lesson.id },
      });

      const publishedLessons = await tx.lesson.findMany({
        where: { status: 'PUBLISHED', subTopic: { topicId } },
        select: { id: true },
      });
      const lessonIds = publishedLessons.map((l) => l.id);
      const completedCount = await tx.lessonCompletion.count({
        where: { userId, lessonId: { in: lessonIds } },
      });
      const percentDone = lessonIds.length > 0 ? Math.round((completedCount / lessonIds.length) * 100) : 0;

      const topicProgress = await tx.topicProgress.upsert({
        where: { userId_topicId: { userId, topicId } },
        update: { percentDone },
        create: { userId, topicId, percentDone },
      });

      const todayUtc = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), new Date().getUTCDate()));
      await tx.dailyActivity.upsert({
        where: { userId_activityDate: { userId, activityDate: todayUtc } },
        update: { lessonsDone: { increment: 1 }, minutesSpent: { increment: lesson.durationM || 10 } },
        create: { userId, activityDate: todayUtc, lessonsDone: 1, minutesSpent: lesson.durationM || 10 },
      });

      return topicProgress;
    });
  },

  getUserLearningProgress(userId) {
    return Promise.all([
      prisma.topicProgress.findMany({ where: { userId }, include: { topic: { select: { slug: true, title: true } } } }),
      prisma.lessonCompletion.findMany({ where: { userId }, select: { lessonId: true, completedAt: true } }),
      prisma.quizAttempt.findMany({ where: { userId }, orderBy: { completedAt: 'desc' }, take: 15 }),
    ]);
  },

  searchTopicsAndLessons({ q, level, skip, take }) {
    const where = {
      status: 'PUBLISHED',
      ...(level !== 'ALL' ? { level } : {}),
      ...(q
        ? {
            OR: [
              { title: { contains: q, mode: 'insensitive' } },
              { description: { contains: q, mode: 'insensitive' } },
              {
                subTopics: {
                  some: {
                    lessons: {
                      some: {
                        status: 'PUBLISHED',
                        title: { contains: q, mode: 'insensitive' },
                      },
                    },
                  },
                },
              },
            ],
          }
        : {}),
    };
    return Promise.all([
      prisma.topic.findMany({ where, orderBy: { order: 'asc' }, skip, take }),
      prisma.topic.count({ where }),
    ]);
  },

  getQuizForStudent(quizId) {
    return prisma.quiz.findUnique({
      where: { id: quizId },
      include: {
        questions: {
          orderBy: { order: 'asc' },
          select: {
            id: true,
            prompt: true,
            type: true,
            difficulty: true,
            codeSnippet: true,
            order: true,
            options: { select: { id: true, label: true } }, // never expose isCorrect before submission
          },
        },
      },
    });
  },

  getQuizWithSolutions(quizId) {
    return prisma.quiz.findUnique({
      where: { id: quizId },
      include: {
        questions: {
          orderBy: { order: 'asc' },
          include: { options: true },
        },
      },
    });
  },

  async saveQuizAttempt(userId, quizId, score, answerRows) {
    return prisma.quizAttempt.create({
      data: {
        userId,
        quizId,
        score,
        answers: {
          create: answerRows,
        },
      },
      include: { answers: true },
    });
  },

  getBookmarks(userId, targetType) {
    return prisma.bookmark.findMany({
      where: { userId, ...(targetType ? { targetType } : {}) },
      orderBy: { createdAt: 'desc' },
    });
  },

  createBookmark(userId, { targetType, targetId }) {
    return prisma.bookmark.upsert({
      where: { userId_targetType_targetId: { userId, targetType, targetId } },
      update: {},
      create: { userId, targetType, targetId },
    });
  },

  deleteBookmark(id, userId) {
    return prisma.bookmark.deleteMany({ where: { id, userId } });
  },

  getNotes(userId, q = '') {
    return prisma.userNote.findMany({
      where: {
        userId,
        ...(q
          ? {
              OR: [
                { title: { contains: q, mode: 'insensitive' } },
                { content: { contains: q, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      orderBy: { updatedAt: 'desc' },
    });
  },

  createNote(userId, data) {
    return prisma.userNote.create({ data: { userId, ...data } });
  },

  updateNote(id, userId, data) {
    return prisma.userNote.updateMany({ where: { id, userId }, data });
  },

  deleteNote(id, userId) {
    return prisma.userNote.deleteMany({ where: { id, userId } });
  },
};
