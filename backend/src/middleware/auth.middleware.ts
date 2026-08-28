import { RequestHandler } from 'express';
import { verifyToken } from '../lib/jwt';
import { AppError, RequestWithUser } from '../types';

export const requireAuth: RequestHandler = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new AppError(401, 'Authentication required', 'NO_TOKEN'));
    }

    const token = authHeader.substring(7);
    const payload = verifyToken(token);

    (req as RequestWithUser).user = { id: payload.userId, role: payload.role };
    next();
  } catch (error) {
    next(error);
  }
};

export const requireAdmin: RequestHandler = (req, res, next) => {
  const user = (req as RequestWithUser).user;

  if (!user || user.role !== 'ADMIN') {
    return next(new AppError(403, 'Admin access required', 'FORBIDDEN'));
  }

  next();
};
