import { apiClient } from './api/apiClient';

export const learningService = {
  getRoadmap: () => apiClient.get('/learning/roadmap').then((r) => r.data.data.topics),
  getCourses: () => apiClient.get('/learning/courses').then((r) => r.data.data.courses),
  getTopicDetail: (topicId: string) =>
    apiClient.get(`/learning/topics/${encodeURIComponent(topicId)}`).then((r) => r.data.data.topic),
  getLesson: (lessonId: string) =>
    apiClient.get(`/learning/lessons/${encodeURIComponent(lessonId)}`).then((r) => r.data.data.lesson),
  completeLesson: (lessonId: string) =>
    apiClient.post(`/learning/lessons/${encodeURIComponent(lessonId)}/complete`).then((r) => r.data.data.progress),
  getProgress: () => apiClient.get('/learning/progress').then((r) => r.data.data),
  search: (q: string, level = 'ALL') =>
    apiClient.get(`/learning/search?q=${encodeURIComponent(q)}&level=${level}`).then((r) => r.data),

  getQuiz: (quizId: string) => apiClient.get(`/learning/quizzes/${quizId}`).then((r) => r.data.data.quiz),
  submitQuizAttempt: (quizId: string, answers: { questionId: string; optionIds: string[] }[]) =>
    apiClient.post(`/learning/quizzes/${quizId}/attempts`, { answers }).then((r) => r.data.data),

  getBookmarks: (targetType?: string) =>
    apiClient
      .get(`/learning/bookmarks${targetType ? `?targetType=${targetType}` : ''}`)
      .then((r) => r.data.data.bookmarks),
  createBookmark: (targetType: 'LESSON' | 'TOPIC' | 'PROBLEM', targetId: string) =>
    apiClient.post('/learning/bookmarks', { targetType, targetId }).then((r) => r.data.data.bookmark),
  deleteBookmark: (bookmarkId: string) =>
    apiClient.delete(`/learning/bookmarks/${bookmarkId}`).then((r) => r.data),

  getNotes: (q = '') =>
    apiClient.get(`/learning/notes${q ? `?q=${encodeURIComponent(q)}` : ''}`).then((r) => r.data.data.notes),
  createNote: (payload: { topicId?: string | null; title: string; content: string }) =>
    apiClient.post('/learning/notes', payload).then((r) => r.data.data.note),
  updateNote: (noteId: string, payload: { title?: string; content?: string }) =>
    apiClient.patch(`/learning/notes/${noteId}`, payload).then((r) => r.data),
  deleteNote: (noteId: string) =>
    apiClient.delete(`/learning/notes/${noteId}`).then((r) => r.data),
};
