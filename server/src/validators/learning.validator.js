import { z } from 'zod';

export const searchLearningSchema = z.object({
  q: z.string().trim().max(100).optional().default(''),
  level: z.enum(['ALL', 'BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT']).optional().default('ALL'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

export const quizAttemptSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string().min(1),
        optionIds: z.array(z.string().min(1)).min(1),
      })
    )
    .min(1, 'At least one answer is required'),
});

export const createBookmarkSchema = z.object({
  targetType: z.enum(['LESSON', 'TOPIC', 'PROBLEM']),
  targetId: z.string().min(1),
});

export const createNoteSchema = z.object({
  topicId: z.string().min(1).optional().nullable(),
  title: z.string().trim().min(1, 'Title is required').max(120),
  content: z.string().trim().min(1, 'Note content is required').max(5000),
});

export const updateNoteSchema = z.object({
  title: z.string().trim().min(1).max(120).optional(),
  content: z.string().trim().min(1).max(5000).optional(),
});
