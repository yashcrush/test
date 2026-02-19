import { z } from 'zod';
import { EVENT_CATEGORIES, LOCATION_TYPES, EVENT_STATES } from '../utils/constants.js';

const eventBase = {
  title: z.string().min(3),
  description: z.string().min(10),
  category: z.enum(EVENT_CATEGORIES),
  locationType: z.enum(LOCATION_TYPES),
  locationDetails: z.string().min(3),
  joinLink: z.string().url().optional().or(z.literal('')),
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
  capacity: z.number().int().min(1),
  state: z.enum(EVENT_STATES).optional(),
};

export const createEventValidator = z
  .object(eventBase)
  .refine((data) => data.endTime > data.startTime, { message: 'endTime must be after startTime', path: ['endTime'] });

export const updateEventValidator = z
  .object({
    ...eventBase,
    title: eventBase.title.optional(),
    description: eventBase.description.optional(),
    category: eventBase.category.optional(),
    locationType: eventBase.locationType.optional(),
    locationDetails: eventBase.locationDetails.optional(),
    startTime: eventBase.startTime.optional(),
    endTime: eventBase.endTime.optional(),
    capacity: eventBase.capacity.optional(),
  })
  .partial();

export const eventParamsValidator = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/),
});

export const getEventQueryValidator = z.object({
  category: z.enum(EVENT_CATEGORIES).optional(),
  type: z.enum(['live', 'upcoming', 'registration', 'past', 'draft']).optional(),
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(50).optional().default(10),
});
