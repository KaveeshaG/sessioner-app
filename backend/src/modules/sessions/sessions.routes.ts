import { Router } from 'express';
import { sessionsController } from './sessions.controller';
import { requireAuth, requireAdmin } from '../../middleware/auth.middleware';

const router = Router();

router.get('/', sessionsController.list);
router.get('/:id', sessionsController.getById);
router.post('/', requireAuth, requireAdmin, sessionsController.create);
router.put('/:id', requireAuth, requireAdmin, sessionsController.update);

export default router;
