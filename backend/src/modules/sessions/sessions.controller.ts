import { Request, Response, NextFunction } from 'express';
import { sessionsService } from './sessions.service';
import { createSessionSchema, updateSessionSchema } from './sessions.schema';

export const sessionsController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const sessions = await sessionsService.listSessions();
      res.json({ data: sessions });
    } catch (error) {
      next(error);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const session = await sessionsService.getSessionById(req.params.id);
      res.json({ data: session });
    } catch (error) {
      next(error);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = createSessionSchema.parse(req.body);
      const session = await sessionsService.createSession(data);
      res.status(201).json({ data: session, message: 'Session created successfully' });
    } catch (error) {
      next(error);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const data = updateSessionSchema.parse(req.body);
      const session = await sessionsService.updateSession(req.params.id, data);
      res.json({ data: session, message: 'Session updated successfully' });
    } catch (error) {
      next(error);
    }
  },
};
