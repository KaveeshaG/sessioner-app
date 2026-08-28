import { Router } from 'express';
import { registrationsController } from './registrations.controller';
import { requireAuth, requireAdmin } from '../../middleware/auth.middleware';

const router = Router();

// Order matters: /me and /session/:id must be defined before /:id
router.get('/me', requireAuth, registrationsController.getMyRegistrations);
router.get('/session/:sessionId', requireAuth, requireAdmin, registrationsController.getSessionRegistrations);
router.post('/', requireAuth, registrationsController.create);
router.delete('/:id', requireAuth, registrationsController.cancel);

export default router;
