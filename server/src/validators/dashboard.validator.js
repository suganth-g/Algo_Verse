import { z } from 'zod';

const optionalUrl = z
  .string()
  .trim()
  .url('Must be a valid URL starting with http:// or https://')
  .refine((v) => v.startsWith('http://') || v.startsWith('https://'), 'Invalid URL protocol')
  .optional()
  .or(z.literal(''));

export const updateProfileSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(80),
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters')
    .max(30)
    .regex(/^[a-zA-Z0-9_]+$/, 'Username may only contain letters, numbers, and underscores')
    .optional(),
  bio: z.string().trim().max(300).optional().or(z.literal('')),
  college: z.string().trim().max(120).optional().or(z.literal('')),
  degree: z.string().trim().max(80).optional().or(z.literal('')),
  department: z.string().trim().max(80).optional().or(z.literal('')),
  graduationYear: z.coerce.number().int().min(1970).max(2040).optional().nullable(),
  location: z.string().trim().max(100).optional().or(z.literal('')),
  githubUrl: optionalUrl,
  linkedinUrl: optionalUrl,
  portfolioUrl: optionalUrl,
  preferredLanguages: z.array(z.string().trim().min(1).max(30)).max(10).optional(),
  skills: z.array(z.string().trim().min(1).max(40)).max(25).optional(),
});

export const updatePrivacySchema = z.object({
  isPublic: z.boolean().optional(),
  showActivity: z.boolean().optional(),
  showAchievements: z.boolean().optional(),
});

export const goalSchema = z.object({
  title: z.enum(['Problems per day', 'Learning minutes per day', 'Lessons per day']),
  targetValue: z.coerce.number().int().min(1).max(500),
});

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const calendarQuerySchema = z.object({
  days: z.coerce.number().int().min(7).max(365).default(90),
});

export const preferencesSchema = z.object({
  themePreference: z.enum(['light', 'dark', 'system']).optional(),
  emailEnabled: z.boolean().optional(),
  inAppEnabled: z.boolean().optional(),
});

export const deleteAccountSchema = z.object({
  confirmation: z.literal('DELETE MY ACCOUNT', {
    errorMap: () => ({ message: 'Type "DELETE MY ACCOUNT" to confirm' }),
  }),
});
