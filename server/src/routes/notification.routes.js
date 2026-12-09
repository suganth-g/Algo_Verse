import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { notificationController } from '../controllers/notification.controller.js';
import { paginationQuerySchema } from '../validators/dashboard.validator.js';

const router = Router();

router.use(authenticate);

router.get('/', validate(paginationQuerySchema, 'query'), asyncHandler(notificationController.list));
router.patch('/read-all', asyncHandler(notificationController.markAllRead));
router.patch('/:notificationId/read', asyncHandler(notificationController.markRead));

export default router;
