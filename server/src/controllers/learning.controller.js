import { ApiResponse } from '../utils/ApiResponse.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { learningService } from '../services/learning.service.js';

export const learningController = {
  async getRoadmap(req, res) {
    const topics = await learningService.getRoadmap(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'DSA roadmap fetched', { topics });
  },

  async getCourses(_req, res) {
    const courses = await learningService.getCourses();
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Courses fetched', { courses });
  },

  async getCourseDetail(req, res) {
    const course = await learningService.getCourseDetail(req.params.courseId);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Course detail fetched', { course });
  },

  async getTopics(req, res) {
    const topics = await learningService.getRoadmap(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Topics fetched', { topics });
  },

  async getTopicDetail(req, res) {
    const topic = await learningService.getTopicDetail(req.params.topicId, req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Topic detail fetched', { topic });
  },

  async getLesson(req, res) {
    const lesson = await learningService.getLesson(req.params.lessonId, req.user.roles || []);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Lesson fetched', { lesson });
  },

  async completeLesson(req, res) {
    const progress = await learningService.completeLesson(req.params.lessonId, req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Lesson marked complete', { progress });
  },

  async getProgress(req, res) {
    const progress = await learningService.getProgress(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Learning progress fetched', progress);
  },

  async search(req, res) {
    const query = req.validatedQuery || { q: '', level: 'ALL', page: 1, limit: 20 };
    const { items, meta } = await learningService.search(query);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Search results', { items }, meta);
  },

  async getQuiz(req, res) {
    const quiz = await learningService.getQuiz(req.params.quizId);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Quiz fetched', { quiz });
  },

  async submitQuizAttempt(req, res) {
    const result = await learningService.submitQuizAttempt(req.params.quizId, req.user.sub, req.body.answers);
    return ApiResponse.success(res, HTTP_STATUS.CREATED, 'Quiz graded', result);
  },

  async getBookmarks(req, res) {
    const bookmarks = await learningService.getBookmarks(req.user.sub, req.query.targetType);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Bookmarks fetched', { bookmarks });
  },

  async createBookmark(req, res) {
    const bookmark = await learningService.createBookmark(req.user.sub, req.body);
    return ApiResponse.success(res, HTTP_STATUS.CREATED, 'Bookmark saved', { bookmark });
  },

  async deleteBookmark(req, res) {
    await learningService.deleteBookmark(req.params.bookmarkId, req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Bookmark removed', {});
  },

  async getNotes(req, res) {
    const notes = await learningService.getNotes(req.user.sub, req.query.q);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Notes fetched', { notes });
  },

  async createNote(req, res) {
    const note = await learningService.createNote(req.user.sub, req.body);
    return ApiResponse.success(res, HTTP_STATUS.CREATED, 'Note created', { note });
  },

  async updateNote(req, res) {
    const result = await learningService.updateNote(req.params.noteId, req.user.sub, req.body);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Note updated', result);
  },

  async deleteNote(req, res) {
    const result = await learningService.deleteNote(req.params.noteId, req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Note deleted', result);
  },
};
