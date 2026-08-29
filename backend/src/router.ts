import { Router, Request } from 'express';
import rateLimit from 'express-rate-limit';

import authRouter from './modules/auth/auth.routes';
import sessionsRouter from './modules/sessions/sessions.routes';
import registrationsRouter from './modules/registrations/registrations.routes';
import adminRouter from './modules/admin/admin.routes';

// Always resolves to a valid key — req.ip can be undefined in some environments
const keyGenerator = (req: Request): string =>
  req.ip ?? req.socket.remoteAddress ?? 'unknown';

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator,
  message: { error: 'Too many requests, please try again later', code: 'RATE_LIMITED' },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator,
  message: { error: 'Too many auth attempts, please try again later', code: 'RATE_LIMITED' },
});

const router = Router();

// General limiter — hits every route under /api/v1
router.use(apiLimiter);

// Stricter limiter on auth endpoints — must be before the auth sub-router
router.use('/auth/login', authLimiter);
router.use('/auth/register', authLimiter);

router.use('/auth', authRouter);
router.use('/sessions', sessionsRouter);
router.use('/registrations', registrationsRouter);
router.use('/admin', adminRouter);

export default router;
