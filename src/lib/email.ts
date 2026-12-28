import "server-only";
import { Resend } from "resend";
import { getContactEnv } from "@/lib/env";

export interface ContactEmailInput {
  name: string;
  email: string;
  message: string;
}

export type SendContactEmailResult =
  | { ok: true; mode: "resend" | "dry-run" }
  | { ok: false; code: "EMAIL_NOT_CONFIGURED" | "DELIVERY_FAILED" };

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendContactEmail(
  input: ContactEmailInput,
): Promise<SendContactEmailResult> {
  const envResult = getContactEnv();

  if (!envResult.configured) {
    console.info(
      "[contact] Resend not configured (%s) — simulated send (dry-run):",
      envResult.missing.join(", "),
      {
        name: input.name,
        email: input.email,
        message: input.message,
      },
    );
    return { ok: true, mode: "dry-run" };
  }

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } =
    envResult.data;

  const resend = new Resend(RESEND_API_KEY);
  const safeName = escapeHtml(input.name);
  const safeEmail = escapeHtml(input.email);
  const safeMessage = escapeHtml(input.message).replaceAll("\n", "<br />");

  try {
    const { error } = await resend.emails.send({
      from: CONTACT_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],
      replyTo: input.email,
      subject: `Portfolio inquiry from ${input.name}`,
      text: [
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        "",
        "Message:",
        input.message,
      ].join("\n"),
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #111;">
          <h2 style="margin: 0 0 12px;">New portfolio contact message</h2>
          <p style="margin: 0 0 4px;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 0 0 16px;"><strong>Email:</strong> ${safeEmail}</p>
          <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
          <p style="margin: 0;">${safeMessage}</p>
        </div>
      `,
    });

    if (error) {
      console.error("[contact] Resend API error:", error.message);
      return { ok: false, code: "DELIVERY_FAILED" };
    }

    return { ok: true, mode: "resend" };
  } catch (error) {
    console.error("[contact] Unexpected error sending email:", error);
    return { ok: false, code: "DELIVERY_FAILED" };
  }
}
