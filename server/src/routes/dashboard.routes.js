import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { dashboardController } from '../controllers/dashboard.controller.js';
import { calendarQuerySchema, goalSchema } from '../validators/dashboard.validator.js';

const router = Router();

router.use(authenticate);

router.get('/overview', asyncHandler(dashboardController.overview));
router.get('/statistics', asyncHandler(dashboardController.statistics));
router.get('/recent-activity', asyncHandler(dashboardController.recentActivity));
router.get('/activity-calendar', validate(calendarQuerySchema, 'query'), asyncHandler(dashboardController.activityCalendar));
router.get('/learning-overview', asyncHandler(dashboardController.learningOverview));
router.get('/coding-overview', asyncHandler(dashboardController.codingOverview));
router.get('/achievements', asyncHandler(dashboardController.achievements));
router.get('/goals', asyncHandler(dashboardController.getGoals));
router.put('/goals', validate(goalSchema), asyncHandler(dashboardController.upsertGoal));

export default router;
