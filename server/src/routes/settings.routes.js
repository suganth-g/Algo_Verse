import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { settingsController } from '../controllers/settings.controller.js';
import { preferencesSchema, deleteAccountSchema } from '../validators/dashboard.validator.js';

const router = Router();

router.use(authenticate);

router.get('/preferences', asyncHandler(settingsController.getPreferences));
router.patch('/preferences', validate(preferencesSchema), asyncHandler(settingsController.updatePreferences));
router.get('/sessions', asyncHandler(settingsController.listSessions));
router.delete('/sessions/:sessionId', asyncHandler(settingsController.revokeSession));
router.delete('/account', validate(deleteAccountSchema), asyncHandler(settingsController.deleteAccount));

export default router;
