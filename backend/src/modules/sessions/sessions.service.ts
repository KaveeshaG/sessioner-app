import prisma from '../../lib/prisma';
import { AppError } from '../../types';
import { CreateSessionInput, UpdateSessionInput } from './sessions.schema';

export class SessionsService {
  async listSessions() {
    return prisma.session.findMany({
      include: {
        _count: {
          select: {
            registrations: { where: { status: 'CONFIRMED' } },
          },
        },
      },
      orderBy: { start_time: 'asc' },
    });
  }

  async getSessionById(id: string) {
    const session = await prisma.session.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            registrations: { where: { status: 'CONFIRMED' } },
          },
        },
      },
    });

    if (!session) {
      throw new AppError(404, 'Session not found', 'SESSION_NOT_FOUND');
    }

    return session;
  }

  async createSession(data: CreateSessionInput) {
    const startTime = new Date(data.start_time);
    const endTime = new Date(data.end_time);

    if (endTime <= startTime) {
      throw new AppError(400, 'End time must be after start time', 'INVALID_TIMES');
    }

    return prisma.session.create({
      data: {
        title: data.title,
        description: data.description,
        speaker_name: data.speaker_name,
        room: data.room,
        start_time: startTime,
        end_time: endTime,
        capacity: data.capacity,
      },
    });
  }

  async updateSession(id: string, data: UpdateSessionInput) {
    const existing = await prisma.session.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError(404, 'Session not found', 'SESSION_NOT_FOUND');
    }

    const startTime = data.start_time ? new Date(data.start_time) : existing.start_time;
    const endTime = data.end_time ? new Date(data.end_time) : existing.end_time;

    if (endTime <= startTime) {
      throw new AppError(400, 'End time must be after start time', 'INVALID_TIMES');
    }

    return prisma.session.update({
      where: { id },
      data: {
        ...(data.title && { title: data.title }),
        ...(data.description && { description: data.description }),
        ...(data.speaker_name && { speaker_name: data.speaker_name }),
        ...(data.room && { room: data.room }),
        ...(data.start_time && { start_time: startTime }),
        ...(data.end_time && { end_time: endTime }),
        ...(data.capacity !== undefined && { capacity: data.capacity }),
      },
    });
  }
}

export const sessionsService = new SessionsService();
