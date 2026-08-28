import prisma from '../../lib/prisma';
import { AppError } from '../../types';

export class AdminService {
  async listUsers() {
    return prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        created_at: true,
        _count: { select: { registrations: { where: { status: 'CONFIRMED' } } } },
      },
      orderBy: { created_at: 'asc' },
    });
  }

  async updateUserRole(targetUserId: string, role: string, requestingUserId: string) {
    if (targetUserId === requestingUserId) {
      throw new AppError(400, 'You cannot change your own role', 'SELF_ROLE_CHANGE');
    }

    const user = await prisma.user.findUnique({ where: { id: targetUserId } });
    if (!user) {
      throw new AppError(404, 'User not found', 'USER_NOT_FOUND');
    }

    if (role !== 'STUDENT' && role !== 'ADMIN') {
      throw new AppError(400, 'Role must be STUDENT or ADMIN', 'INVALID_ROLE');
    }

    const updated = await prisma.user.update({
      where: { id: targetUserId },
      data: { role },
      select: { id: true, name: true, email: true, role: true, created_at: true },
    });

    return updated;
  }
}

export const adminService = new AdminService();
