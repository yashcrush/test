import { z } from 'zod';

export const createReviewValidator = z.object({
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(3),
  isAnonymous: z.boolean().optional().default(false),
});
