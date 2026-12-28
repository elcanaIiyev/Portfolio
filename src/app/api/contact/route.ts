import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { sendContactEmail } from "@/lib/email";
import { contactRateLimiter, getClientIp } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validation/contact";
import type { ApiResponse } from "@/types/api";

const MIN_SUBMIT_TIME_MS = 2500;
const MAX_BODY_BYTES = 16 * 1024;

export async function POST(
  request: NextRequest,
): Promise<NextResponse<ApiResponse>> {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: "PAYLOAD_TOO_LARGE",
          message: "Request body is too large.",
        },
      },
      { status: 413 },
    );
  }

  let rawBody: unknown;

  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: "INVALID_JSON",
          message: "Request body must be valid JSON.",
        },
      },
      { status: 400 },
    );
  }

  if (typeof rawBody !== "object" || rawBody === null || Array.isArray(rawBody)) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: "INVALID_JSON",
          message: "Request body must be a JSON object.",
        },
      },
      { status: 400 },
    );
  }

  const record = rawBody as Record<string, unknown>;

  // Abuse protection: silent success for honeypot or impossibly fast bot submissions.
  const honeypotFilled =
    typeof record.company === "string" && record.company.trim().length > 0;
  const submittedTooFast =
    typeof record.startedAt === "number" &&
    Number.isFinite(record.startedAt) &&
    Date.now() - record.startedAt < MIN_SUBMIT_TIME_MS;

  if (honeypotFilled || submittedTooFast) {
    return NextResponse.json(
      {
        ok: true,
        message: "Thanks for reaching out! Your message has been received.",
      },
      { status: 200 },
    );
  }

  // Lightweight per-IP rate limiting.
  const ip = getClientIp(request);
  const rateLimit = contactRateLimiter.check(ip);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: "RATE_LIMITED",
          message:
            "Too many messages sent recently. Please wait a few minutes before trying again.",
        },
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      },
    );
  }

  // Server-side validation with Zod.
  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const flattened = z.flattenError(parsed.error);
    const fieldErrors: Record<string, string[]> = {};

    for (const [field, messages] of Object.entries(flattened.fieldErrors)) {
      if (messages && messages.length > 0) {
        fieldErrors[field] = messages;
      }
    }

    return NextResponse.json(
      {
        ok: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Please fix the highlighted fields and try again.",
          fieldErrors,
        },
      },
      { status: 422 },
    );
  }

  const delivery = await sendContactEmail({
    name: parsed.data.name,
    email: parsed.data.email,
    message: parsed.data.message,
  });

  if (!delivery.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: delivery.code,
          message:
            "Unable to send your message right now. Please try again later or reach out directly via email.",
        },
      },
      { status: 500 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message: "Thanks for reaching out! Your message has been sent.",
    },
    { status: 200 },
  );
}
