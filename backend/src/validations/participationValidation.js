import { z } from 'zod';

export const joinEventValidator = z.object({
  role: z.enum(['ATTENDEE', 'VOLUNTEER']).optional().default('ATTENDEE'),
});

export const organizerDashboardQueryValidator = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(50).optional().default(10),
});
