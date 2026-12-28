import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .max(254, "Email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(10, "Please enter at least 10 characters.")
    .max(5000, "Message must be 5,000 characters or fewer."),
  // Honeypot field — real users leave this blank.
  company: z.string().max(200).optional().default(""),
  // Optional client mount timestamp (ms) for basic bot-speed detection.
  startedAt: z.number().int().positive().optional(),
});

export type ContactPayload = z.infer<typeof contactSchema>;
