import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { learningController } from '../controllers/learning.controller.js';
import {
  searchLearningSchema,
  quizAttemptSchema,
  createBookmarkSchema,
  createNoteSchema,
  updateNoteSchema,
} from '../validators/learning.validator.js';

const router = Router();

router.use(authenticate);

router.get('/roadmap', asyncHandler(learningController.getRoadmap));
router.get('/courses', asyncHandler(learningController.getCourses));
router.get('/courses/:courseId', asyncHandler(learningController.getCourseDetail));
router.get('/topics', asyncHandler(learningController.getTopics));
router.get('/topics/:topicId', asyncHandler(learningController.getTopicDetail));
router.get('/lessons/:lessonId', asyncHandler(learningController.getLesson));
router.post('/lessons/:lessonId/complete', asyncHandler(learningController.completeLesson));
router.get('/progress', asyncHandler(learningController.getProgress));
router.get('/search', validate(searchLearningSchema, 'query'), asyncHandler(learningController.search));

router.get('/quizzes/:quizId', asyncHandler(learningController.getQuiz));
router.post('/quizzes/:quizId/attempts', validate(quizAttemptSchema), asyncHandler(learningController.submitQuizAttempt));

router.get('/bookmarks', asyncHandler(learningController.getBookmarks));
router.post('/bookmarks', validate(createBookmarkSchema), asyncHandler(learningController.createBookmark));
router.delete('/bookmarks/:bookmarkId', asyncHandler(learningController.deleteBookmark));

router.get('/notes', asyncHandler(learningController.getNotes));
router.post('/notes', validate(createNoteSchema), asyncHandler(learningController.createNote));
router.patch('/notes/:noteId', validate(updateNoteSchema), asyncHandler(learningController.updateNote));
router.delete('/notes/:noteId', asyncHandler(learningController.deleteNote));

export default router;
