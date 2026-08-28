import { Request, Response, NextFunction } from 'express';
import { AppError } from '../types';

export function errorMiddleware(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error(`[Error] ${req.method} ${req.path}:`, err);

  if (err instanceof AppError) {
    res.status(err.status).json({ error: err.message, code: err.code });
    return;
  }

  if (err.name === 'ZodError') {
    res.status(400).json({
      error: err.errors?.[0]?.message || 'Validation error',
      code: 'VALIDATION_ERROR',
    });
    return;
  }

  // Prisma errors
  if (err.code === 'P2002') {
    res.status(409).json({
      error: 'A record with this value already exists',
      code: 'DUPLICATE_ENTRY',
    });
    return;
  }

  if (err.code === 'P2025') {
    res.status(404).json({
      error: 'Record not found',
      code: 'NOT_FOUND',
    });
    return;
  }

  res.status(500).json({
    error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
    code: 'INTERNAL_ERROR',
  });
}
