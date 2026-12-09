import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { authController } from '../controllers/auth.controller.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { validate } from '../middleware/validation.middleware.js';
import { authenticate } from '../middleware/auth.middleware.js';
import {
  registerSchema,
  loginSchema,
  verifyEmailSchema,
  emailOnlySchema,
  resetPasswordSchema,
} from '../validators/auth.validator.js';

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many auth attempts, try again later', error: { code: 'TOO_MANY_REQUESTS' } },
});

router.post('/register', authLimiter, validate(registerSchema), asyncHandler(authController.register));
router.post('/login', authLimiter, validate(loginSchema), asyncHandler(authController.login));
router.post('/refresh', asyncHandler(authController.refresh));
router.post('/logout', asyncHandler(authController.logout));
router.post('/logout-all', authenticate, asyncHandler(authController.logoutAll));
router.get('/me', authenticate, asyncHandler(authController.me));
router.post('/verify-email', authLimiter, validate(verifyEmailSchema), asyncHandler(authController.verifyEmail));
router.post('/resend-verification', authLimiter, validate(emailOnlySchema), asyncHandler(authController.resendVerification));
router.post('/forgot-password', authLimiter, validate(emailOnlySchema), asyncHandler(authController.forgotPassword));
router.post('/reset-password', authLimiter, validate(resetPasswordSchema), asyncHandler(authController.resetPassword));
router.get('/sessions', authenticate, asyncHandler(authController.listSessions));
router.delete('/sessions/:sessionId', authenticate, asyncHandler(authController.revokeSession));

export default router;
