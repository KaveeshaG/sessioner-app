import prisma from '../../lib/prisma';
import { AppError } from '../../types';

export class RegistrationsService {
  async registerForSession(userId: string, sessionId: string) {
    const session = await prisma.session.findUnique({ where: { id: sessionId } });
    if (!session) {
      throw new AppError(404, 'Session not found', 'SESSION_NOT_FOUND');
    }

    const existing = await prisma.registration.findFirst({
      where: { user_id: userId, session_id: sessionId, status: 'CONFIRMED' },
    });
    if (existing) {
      throw new AppError(409, 'You are already registered for this session', 'ALREADY_REGISTERED');
    }

    // Check for time conflicts with already-registered sessions
    const conflicting = await prisma.registration.findFirst({
      where: {
        user_id: userId,
        status: 'CONFIRMED',
        session: {
          AND: [
            { start_time: { lt: session.end_time } },
            { end_time: { gt: session.start_time } },
          ],
        },
      },
      include: { session: { select: { title: true, start_time: true } } },
    });
    if (conflicting) {
      throw new AppError(
        409,
        `Time conflict with "${conflicting.session?.title}" which runs at the same time`,
        'TIME_CONFLICT',
      );
    }

    const confirmedCount = await prisma.registration.count({
      where: { session_id: sessionId, status: 'CONFIRMED' },
    });

    if (confirmedCount >= session.capacity) {
      throw new AppError(400, 'Session is at full capacity', 'CAPACITY_EXCEEDED');
    }

    return prisma.registration.create({
      data: { user_id: userId, session_id: sessionId, status: 'CONFIRMED' },
      include: { session: true },
    });
  }

  async cancelRegistration(registrationId: string, requestingUserId: string) {
    const registration = await prisma.registration.findUnique({
      where: { id: registrationId },
    });

    if (!registration) {
      throw new AppError(404, 'Registration not found', 'REGISTRATION_NOT_FOUND');
    }

    if (registration.user_id !== requestingUserId) {
      throw new AppError(403, 'You cannot cancel this registration', 'FORBIDDEN');
    }

    return prisma.registration.update({
      where: { id: registrationId },
      data: { status: 'CANCELLED' },
    });
  }

  async getMyRegistrations(userId: string) {
    return prisma.registration.findMany({
      where: { user_id: userId },
      include: { session: true },
      orderBy: { registered_at: 'desc' },
    });
  }

  async getSessionRegistrations(sessionId: string) {
    const session = await prisma.session.findUnique({ where: { id: sessionId } });
    if (!session) {
      throw new AppError(404, 'Session not found', 'SESSION_NOT_FOUND');
    }

    return prisma.registration.findMany({
      where: { session_id: sessionId },
      include: {
        user: { select: { id: true, name: true, email: true, role: true } },
      },
      orderBy: { registered_at: 'asc' },
    });
  }
}

export const registrationsService = new RegistrationsService();
