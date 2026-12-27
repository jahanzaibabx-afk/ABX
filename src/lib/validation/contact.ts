import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  subject: z.string().trim().min(3).max(140),
  message: z.string().trim().min(20).max(5000),
  // Accept the honeypot value so the server action can silently discard bot submissions.
  website: z.string().max(300).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
