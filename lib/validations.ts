import { z } from 'zod';

export const leadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().regex(/^[0-9+\-\s()]{10,15}$/, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email').optional().or(z.literal('')),
  budget: z.string().optional(),
  configuration: z.string().optional(),
  buyingTimeline: z.string().optional(),
});
