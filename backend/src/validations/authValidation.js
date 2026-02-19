import { z } from 'zod';

export const registerValidator = z.object({
  name: z.string().min(2),
  username: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
  profileImage: z.string().url().optional().or(z.literal('')),
});

export const loginValidator = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
