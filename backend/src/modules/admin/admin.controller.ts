import { Response, NextFunction } from 'express';
import { adminService } from './admin.service';
import { RequestWithUser } from '../../types';

export const adminController = {
  async listUsers(req: RequestWithUser, res: Response, next: NextFunction) {
    try {
      const users = await adminService.listUsers();
      res.json({ data: users });
    } catch (error) {
      next(error);
    }
  },

  async updateUserRole(req: RequestWithUser, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { role } = req.body;
      const requestingUserId = req.user!.id;
      const user = await adminService.updateUserRole(id, role, requestingUserId);
      res.json({ data: user, message: 'Role updated successfully' });
    } catch (error) {
      next(error);
    }
  },
};
