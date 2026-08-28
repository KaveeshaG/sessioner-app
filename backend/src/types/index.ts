import { Request } from 'express';

export class AppError extends Error {
  constructor(
    public status: number,
    message: string,
    public code: string
  ) {
    super(message);
    this.name = 'AppError';
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export interface AuthUser {
  id: string;
  role: string;
}

export interface RequestWithUser extends Request {
  user?: AuthUser;
}
