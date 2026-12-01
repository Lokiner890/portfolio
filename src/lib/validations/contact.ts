import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(200).optional(),
});

export type ContactData = z.infer<typeof contactSchema>;
