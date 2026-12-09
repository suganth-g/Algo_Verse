import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { upload } from '../uploads/upload.config.js';
import { profileController } from '../controllers/profile.controller.js';
import { updateProfileSchema, updatePrivacySchema } from '../validators/dashboard.validator.js';

const router = Router();

router.get('/me', authenticate, asyncHandler(profileController.getMe));
router.patch('/me', authenticate, validate(updateProfileSchema), asyncHandler(profileController.updateMe));
router.post('/avatar', authenticate, upload.single('avatar'), asyncHandler(profileController.uploadAvatar));
router.patch('/privacy', authenticate, validate(updatePrivacySchema), asyncHandler(profileController.updatePrivacy));
router.get('/:username', asyncHandler(profileController.getPublic));

export default router;
