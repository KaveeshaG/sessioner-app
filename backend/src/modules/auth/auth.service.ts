import bcrypt from 'bcryptjs';
import prisma from '../../lib/prisma';
import { signToken } from '../../lib/jwt';
import { AppError } from '../../types';
import { RegisterInput, LoginInput } from './auth.schema';

type SafeUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  created_at: Date;
};

interface AuthResult {
  user: SafeUser;
  token: string;
}

function excludePassword(user: { id: string; name: string; email: string; role: string; created_at: Date; password_hash: string }): SafeUser {
  const { password_hash, ...safeUser } = user;
  return safeUser;
}

export class AuthService {
  async register(data: RegisterInput): Promise<AuthResult> {
    const existing = await prisma.user.findUnique({ where: { email: data.email } });
    if (existing) {
      throw new AppError(409, 'An account with this email already exists', 'EMAIL_TAKEN');
    }

    const password_hash = await bcrypt.hash(data.password, 12);
    const user = await prisma.user.create({
      data: { name: data.name, email: data.email, password_hash },
    });

    const token = signToken({ userId: user.id, role: user.role });
    return { user: excludePassword(user), token };
  }

  async login(data: LoginInput): Promise<AuthResult> {
    const user = await prisma.user.findUnique({ where: { email: data.email } });
    if (!user) {
      throw new AppError(401, 'Invalid credentials', 'INVALID_CREDENTIALS');
    }

    const isValid = await bcrypt.compare(data.password, user.password_hash);
    if (!isValid) {
      throw new AppError(401, 'Invalid credentials', 'INVALID_CREDENTIALS');
    }

    const token = signToken({ userId: user.id, role: user.role });
    return { user: excludePassword(user), token };
  }

  async getMe(userId: string): Promise<SafeUser> {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new AppError(404, 'User not found', 'USER_NOT_FOUND');
    }
    return excludePassword(user);
  }
}

export const authService = new AuthService();
