import { z } from 'zod';

export const createSessionSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(200),
  description: z.string().min(10, 'Description must be at least 10 characters').max(2000),
  speaker_name: z.string().min(2, 'Speaker name must be at least 2 characters'),
  room: z.string().min(1, 'Room is required'),
  start_time: z.string().datetime('Invalid start time format'),
  end_time: z.string().datetime('Invalid end time format'),
  capacity: z.number().int().min(1, 'Capacity must be at least 1').max(1000),
});

export const updateSessionSchema = createSessionSchema.partial();

export type CreateSessionInput = z.infer<typeof createSessionSchema>;
export type UpdateSessionInput = z.infer<typeof updateSessionSchema>;
