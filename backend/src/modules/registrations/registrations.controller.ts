import { Request, Response, NextFunction } from 'express';
import { registrationsService } from './registrations.service';
import { createRegistrationSchema } from './registrations.schema';
import { RequestWithUser } from '../../types';

export const registrationsController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { sessionId } = createRegistrationSchema.parse(req.body);
      const userId = (req as RequestWithUser).user!.id;
      const registration = await registrationsService.registerForSession(userId, sessionId);
      res.status(201).json({ data: registration, message: 'Successfully registered for session' });
    } catch (error) {
      next(error);
    }
  },

  async getMyRegistrations(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req as RequestWithUser).user!.id;
      const registrations = await registrationsService.getMyRegistrations(userId);
      res.json({ data: registrations });
    } catch (error) {
      next(error);
    }
  },

  async cancel(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req as RequestWithUser).user!.id;
      const registration = await registrationsService.cancelRegistration(req.params.id, userId);
      res.json({ data: registration, message: 'Registration cancelled successfully' });
    } catch (error) {
      next(error);
    }
  },

  async getSessionRegistrations(req: Request, res: Response, next: NextFunction) {
    try {
      const registrations = await registrationsService.getSessionRegistrations(req.params.sessionId);
      res.json({ data: registrations });
    } catch (error) {
      next(error);
    }
  },
};
