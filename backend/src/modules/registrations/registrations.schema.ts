import { z } from 'zod';

export const createRegistrationSchema = z.object({
  sessionId: z.string().min(1, 'Session ID is required'),
});

export type CreateRegistrationInput = z.infer<typeof createRegistrationSchema>;
