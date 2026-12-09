import { learningRepository } from '../repositories/learning.repository.js';
import { ApiError } from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

export const learningService = {
  getCourses() {
    return learningRepository.getCourses();
  },

  async getCourseDetail(courseId) {
    const course = await learningRepository.getCourseById(courseId);
    if (!course) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Course not found', 'NOT_FOUND');
    }
    return course;
  },

  async getRoadmap(userId) {
    const [topics, progressTuple] = await Promise.all([
      learningRepository.getRoadmapTopics(),
      learningRepository.getUserLearningProgress(userId),
    ]);

    const [topicProgress] = progressTuple;
    const progressMap = new Map(topicProgress.map((p) => [p.topic.slug, p.percentDone]));

    return topics.map((t) => {
      const percentDone = progressMap.get(t.slug) || 0;
      const missingPrereqs = (t.prerequisiteSlugs || []).filter((slug) => (progressMap.get(slug) || 0) < 100);
      const lessonCount = t.subTopics.reduce((acc, st) => acc + st.lessons.length, 0);

      return {
        id: t.id,
        slug: t.slug,
        title: t.title,
        description: t.description,
        level: t.level,
        estimatedMinutes: t.estimatedMinutes,
        prerequisiteSlugs: t.prerequisiteSlugs,
        relatedSlugs: t.relatedSlugs,
        percentDone,
        status: percentDone >= 100 ? 'COMPLETED' : percentDone > 0 ? 'IN_PROGRESS' : 'NOT_STARTED',
        isUnlocked: missingPrereqs.length === 0,
        missingPrereqs,
        lessonCount,
        order: t.order,
      };
    });
  },

  async getTopicDetail(topicId, userId) {
    const topic = await learningRepository.getTopicByIdOrSlug(topicId);
    if (!topic) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Topic not found', 'NOT_FOUND');
    }
    const [, completions] = await learningRepository.getUserLearningProgress(userId);
    const completedSet = new Set(completions.map((c) => c.lessonId));

    return {
      ...topic,
      subTopics: topic.subTopics.map((st) => ({
        ...st,
        lessons: st.lessons.map((l) => ({
          ...l,
          completed: completedSet.has(l.id),
        })),
      })),
    };
  },

  async getLesson(lessonId, userRoles = []) {
    const lesson = await learningRepository.getLessonByIdOrSlug(lessonId);
    if (!lesson) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Lesson not found', 'NOT_FOUND');
    }
    const isAdmin = userRoles.includes('ADMIN') || userRoles.includes('INSTRUCTOR');
    if (lesson.status !== 'PUBLISHED' && !isAdmin) {
      throw new ApiError(HTTP_STATUS.FORBIDDEN, 'This lesson is currently a draft and not published', 'UNPUBLISHED_CONTENT');
    }
    return lesson;
  },

  async completeLesson(lessonId, userId) {
    const lesson = await learningRepository.getLessonByIdOrSlug(lessonId);
    if (!lesson || lesson.status !== 'PUBLISHED') {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Published lesson not found', 'NOT_FOUND');
    }
    return learningRepository.completeLesson(userId, lesson);
  },

  async getProgress(userId) {
    const [topicProgress, completions, quizAttempts] = await learningRepository.getUserLearningProgress(userId);
    return {
      completedLessonsCount: completions.length,
      completedLessonIds: completions.map((c) => c.lessonId),
      topicProgress,
      recentQuizAttempts: quizAttempts,
    };
  },

  async search({ q, level, page, limit }) {
    const skip = (page - 1) * limit;
    const [items, total] = await learningRepository.searchTopicsAndLessons({ q, level, skip, take: limit });
    return {
      items,
      meta: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  },

  async getQuiz(quizId) {
    const quiz = await learningRepository.getQuizForStudent(quizId);
    if (!quiz) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Quiz not found', 'NOT_FOUND');
    }
    return quiz;
  },

  async submitQuizAttempt(quizId, userId, answers) {
    const quiz = await learningRepository.getQuizWithSolutions(quizId);
    if (!quiz) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Quiz not found', 'NOT_FOUND');
    }

    const submittedMap = new Map(answers.map((a) => [a.questionId, new Set(a.optionIds)]));
    let correctCount = 0;
    const answerRows = [];
    const breakdown = [];

    for (const q of quiz.questions) {
      const correctIds = new Set(q.options.filter((o) => o.isCorrect).map((o) => o.id));
      const chosenIds = submittedMap.get(q.id) || new Set();

      const isCorrect =
        chosenIds.size === correctIds.size && [...correctIds].every((id) => chosenIds.has(id));
      if (isCorrect) correctCount++;

      for (const optId of chosenIds) {
        answerRows.push({ questionId: q.id, optionId: optId });
      }

      breakdown.push({
        questionId: q.id,
        isCorrect,
        explanation: q.explanation,
        correctOptionIds: [...correctIds],
      });
    }

    const totalQuestions = quiz.questions.length;
    const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const attempt = await learningRepository.saveQuizAttempt(userId, quizId, score, answerRows);

    return {
      attemptId: attempt.id,
      score,
      correctCount,
      totalQuestions,
      breakdown,
    };
  },

  getBookmarks(userId, targetType) {
    return learningRepository.getBookmarks(userId, targetType);
  },

  createBookmark(userId, payload) {
    return learningRepository.createBookmark(userId, payload);
  },

  deleteBookmark(bookmarkId, userId) {
    return learningRepository.deleteBookmark(bookmarkId, userId);
  },

  getNotes(userId, q) {
    return learningRepository.getNotes(userId, q);
  },

  createNote(userId, payload) {
    return learningRepository.createNote(userId, payload);
  },

  async updateNote(noteId, userId, payload) {
    const res = await learningRepository.updateNote(noteId, userId, payload);
    if (res.count === 0) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Note not found', 'NOT_FOUND');
    }
    return { updated: true };
  },

  async deleteNote(noteId, userId) {
    const res = await learningRepository.deleteNote(noteId, userId);
    if (res.count === 0) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Note not found', 'NOT_FOUND');
    }
    return { deleted: true };
  },
};
