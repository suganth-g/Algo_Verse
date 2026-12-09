import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../../src/app.js';
import { signAccessToken } from '../../src/utils/tokens.js';
import { learningRepository } from '../../src/repositories/learning.repository.js';
import { DSA_CURRICULUM_MODULES } from '../../prisma/curriculumData.js';

describe('AlgoVerse Phase 07 DSA Learning System', () => {
  const studentToken = signAccessToken({ sub: 'student_1', email: 's@algoverse.local', roles: ['STUDENT'], permissions: [] });
  const adminToken = signAccessToken({ sub: 'admin_1', email: 'a@algoverse.local', roles: ['ADMIN'], permissions: [] });

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('contains all 16 curriculum modules in curriculumData.js', () => {
    expect(DSA_CURRICULUM_MODULES.length).toBe(16);
    const publishedLessons = DSA_CURRICULUM_MODULES.flatMap((m) => m.lessons).filter((l) => l.status === 'PUBLISHED');
    expect(publishedLessons.length).toBeGreaterThanOrEqual(5);
    for (const l of publishedLessons) {
      expect(l.codeExamples?.javascript).toBeTruthy();
      expect(l.codeExamples?.python).toBeTruthy();
      expect(l.codeExamples?.cpp).toBeTruthy();
      expect(l.codeExamples?.java).toBeTruthy();
    }
  });

  it('rejects unauthenticated requests to /api/v1/learning/roadmap', async () => {
    const res = await request(app).get('/api/v1/learning/roadmap');
    expect(res.status).toBe(401);
  });

  it('computes roadmap prerequisites and completion status accurately', async () => {
    vi.spyOn(learningRepository, 'getRoadmapTopics').mockResolvedValue([
      {
        id: 't1',
        slug: 'module-01-fundamentals',
        title: 'Module 01',
        description: 'Basics',
        level: 'BEGINNER',
        estimatedMinutes: 90,
        prerequisiteSlugs: [],
        relatedSlugs: [],
        order: 1,
        subTopics: [{ lessons: [{ id: 'l1' }] }],
      },
      {
        id: 't2',
        slug: 'module-02-arrays-strings',
        title: 'Module 02',
        description: 'Arrays',
        level: 'BEGINNER',
        estimatedMinutes: 120,
        prerequisiteSlugs: ['module-01-fundamentals'],
        relatedSlugs: [],
        order: 2,
        subTopics: [{ lessons: [{ id: 'l2' }] }],
      },
    ]);
    vi.spyOn(learningRepository, 'getUserLearningProgress').mockResolvedValue([
      [{ topic: { slug: 'module-01-fundamentals' }, percentDone: 100 }],
      [],
      [],
    ]);

    const res = await request(app)
      .get('/api/v1/learning/roadmap')
      .set('Authorization', `Bearer ${studentToken}`);

    expect(res.status).toBe(200);
    expect(res.body.data.topics[0].isUnlocked).toBe(true);
    expect(res.body.data.topics[0].status).toBe('COMPLETED');
    expect(res.body.data.topics[1].isUnlocked).toBe(true);
  });

  it('blocks DRAFT lessons for STUDENT role but allows ADMIN role', async () => {
    vi.spyOn(learningRepository, 'getLessonByIdOrSlug').mockResolvedValue({
      id: 'l_draft',
      slug: 'draft-lesson',
      title: 'Draft Lesson',
      status: 'DRAFT',
    });

    const studentRes = await request(app)
      .get('/api/v1/learning/lessons/draft-lesson')
      .set('Authorization', `Bearer ${studentToken}`);
    expect(studentRes.status).toBe(403);
    expect(studentRes.body.error.code).toBe('UNPUBLISHED_CONTENT');

    const adminRes = await request(app)
      .get('/api/v1/learning/lessons/draft-lesson')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(adminRes.status).toBe(200);
  });

  it('scores quizzes server-side including multi-select without leaking answers beforehand', async () => {
    vi.spyOn(learningRepository, 'getQuizForStudent').mockResolvedValue({
      id: 'q1',
      title: 'Asymptotic Check',
      questions: [
        { id: 'qq1', prompt: 'Tight bound?', type: 'SINGLE_CHOICE', options: [{ id: 'o1', label: 'Theta' }] },
      ],
    });
    const fetchRes = await request(app)
      .get('/api/v1/learning/quizzes/q1')
      .set('Authorization', `Bearer ${studentToken}`);
    expect(fetchRes.status).toBe(200);
    expect(fetchRes.body.data.quiz.questions[0].options[0].isCorrect).toBeUndefined();

    vi.spyOn(learningRepository, 'getQuizWithSolutions').mockResolvedValue({
      id: 'q1',
      questions: [
        {
          id: 'qq1',
          explanation: 'Theta is tight bound',
          options: [
            { id: 'o1', isCorrect: true },
            { id: 'o2', isCorrect: false },
          ],
        },
        {
          id: 'qq2',
          explanation: 'Select both sub-quadratic options',
          options: [
            { id: 'o3', isCorrect: true },
            { id: 'o4', isCorrect: true },
            { id: 'o5', isCorrect: false },
          ],
        },
      ],
    });
    vi.spyOn(learningRepository, 'saveQuizAttempt').mockResolvedValue({ id: 'att_1' });

    const submitRes = await request(app)
      .post('/api/v1/learning/quizzes/q1/attempts')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({
        answers: [
          { questionId: 'qq1', optionIds: ['o1'] },
          { questionId: 'qq2', optionIds: ['o3', 'o4'] },
        ],
      });

    expect(submitRes.status).toBe(201);
    expect(submitRes.body.data.score).toBe(100);
    expect(submitRes.body.data.correctCount).toBe(2);
  });

  it('isolates private notes and bookmarks by authenticated userId', async () => {
    const createSpy = vi.spyOn(learningRepository, 'createNote').mockResolvedValue({
      id: 'note_1',
      userId: 'student_1',
      title: 'Binary Search',
      content: 'Use lo + (hi - lo) / 2',
    });

    const createRes = await request(app)
      .post('/api/v1/learning/notes')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({ title: 'Binary Search', content: 'Use lo + (hi - lo) / 2' });
    expect(createRes.status).toBe(201);
    expect(createSpy).toHaveBeenCalledWith('student_1', { title: 'Binary Search', content: 'Use lo + (hi - lo) / 2' });

    vi.spyOn(learningRepository, 'deleteNote').mockResolvedValue({ count: 0 });
    const otherDelete = await request(app)
      .delete('/api/v1/learning/notes/note_1')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(otherDelete.status).toBe(404);
  });
});
