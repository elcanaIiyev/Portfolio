"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import {
  FieldError,
  Input,
  Label,
  Textarea,
} from "@/components/ui/FormField";
import type { ApiResponse } from "@/types/api";

type ContactField = "name" | "email" | "message";
type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const idPrefix = useId();
  const startedAtRef = useRef<number | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<ContactField, string>>
  >({});

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const isSubmitting = status === "submitting";

  function clearFieldError(field: ContactField) {
    if (!fieldErrors[field]) return;
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setStatus("submitting");
    setFeedback(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          company,
          startedAt: startedAtRef.current ?? undefined,
        }),
      });

      let payload: ApiResponse | null = null;
      try {
        payload = (await response.json()) as ApiResponse;
      } catch {
        payload = null;
      }

      if (!response.ok || !payload || !payload.ok) {
        if (payload && !payload.ok && payload.error.fieldErrors) {
          const nextFieldErrors: Partial<Record<ContactField, string>> = {};
          for (const field of ["name", "email", "message"] as const) {
            const firstMessage = payload.error.fieldErrors[field]?.[0];
            if (firstMessage) {
              nextFieldErrors[field] = firstMessage;
            }
          }
          setFieldErrors(nextFieldErrors);
        }

        setStatus("error");
        setFeedback(
          payload && !payload.ok
            ? payload.error.message
            : "Server error while sending your message. Please try again later.",
        );
        return;
      }

      setStatus("success");
      setFeedback(payload.message);
      setName("");
      setEmail("");
      setMessage("");
      setCompany("");
      startedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your message. Please check your connection and try again.",
      );
    }
  }

  const nameId = `${idPrefix}-name`;
  const emailId = `${idPrefix}-email`;
  const messageId = `${idPrefix}-message`;
  const companyId = `${idPrefix}-company`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field for automated bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={companyId}>Company</label>
        <input
          id={companyId}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
        />
      </div>

      <div>
        <Label htmlFor={nameId}>Name</Label>
        <Input
          id={nameId}
          name="name"
          type="text"
          autoComplete="name"
          required
          disabled={isSubmitting}
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            clearFieldError("name");
          }}
          placeholder="Your name"
          hasError={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? `${nameId}-error` : undefined}
          className="mt-2"
        />
        <FieldError id={`${nameId}-error`} message={fieldErrors.name} />
      </div>

      <div>
        <Label htmlFor={emailId}>Email</Label>
        <Input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          required
          disabled={isSubmitting}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            clearFieldError("email");
          }}
          placeholder="you@example.com"
          hasError={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? `${emailId}-error` : undefined}
          className="mt-2"
        />
        <FieldError id={`${emailId}-error`} message={fieldErrors.email} />
      </div>

      <div>
        <Label htmlFor={messageId}>Message</Label>
        <Textarea
          id={messageId}
          name="message"
          required
          disabled={isSubmitting}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            clearFieldError("message");
          }}
          placeholder="Tell me about your project or opportunity..."
          hasError={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? `${messageId}-error` : undefined
          }
          className="mt-2"
        />
        <FieldError id={`${messageId}-error`} message={fieldErrors.message} />
      </div>

      {feedback && status === "success" ? (
        <div
          role="status"
          className="rounded-sm border border-success/40 bg-elevated px-4 py-3 text-sm text-success"
        >
          {feedback}
        </div>
      ) : null}

      {feedback && status === "error" ? (
        <div
          role="alert"
          className="rounded-sm border border-danger/40 bg-elevated px-4 py-3 text-sm text-danger"
        >
          {feedback}
        </div>
      ) : null}

      <div className="pt-1">
        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={isSubmitting}
          aria-busy={isSubmitting || undefined}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? "Sending…" : "Send Message"}
        </Button>
      </div>
    </form>
  );
}
