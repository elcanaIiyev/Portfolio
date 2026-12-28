import "server-only";
import { z } from "zod";

const contactEnvSchema = z.object({
  RESEND_API_KEY: z.string().min(1),
  CONTACT_TO_EMAIL: z.email(),
  CONTACT_FROM_EMAIL: z.string().min(1),
});

export type ContactEnv = z.infer<typeof contactEnvSchema>;

export type ContactEnvResult =
  | { configured: true; data: ContactEnv }
  | { configured: false; missing: string[] };

export function getContactEnv(): ContactEnvResult {
  const parsed = contactEnvSchema.safeParse({
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
  });

  if (parsed.success) {
    return { configured: true, data: parsed.data };
  }

  const missing = parsed.error.issues.map((issue) => issue.path.join("."));
  return { configured: false, missing };
}
