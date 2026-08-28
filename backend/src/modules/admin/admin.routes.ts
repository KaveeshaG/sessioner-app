import { Router } from 'express';
import { requireAuth, requireAdmin } from '../../middleware/auth.middleware';
import { adminController } from './admin.controller';

const router = Router();

router.use(requireAuth, requireAdmin);

router.get('/users', adminController.listUsers);
router.patch('/users/:id/role', adminController.updateUserRole);

export default router;
