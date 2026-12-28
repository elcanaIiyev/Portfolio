import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

const controlBase =
  "w-full rounded-sm border bg-elevated px-3.5 py-2.5 text-body text-primary placeholder:text-muted transition-colors duration-150 focus:border-accent focus:outline-none disabled:cursor-not-allowed disabled:opacity-50";

export type LabelProps = ComponentPropsWithoutRef<"label">;

export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      className={cn("block text-sm font-medium text-primary", className)}
      {...props}
    />
  );
}

export interface InputProps extends ComponentPropsWithoutRef<"input"> {
  hasError?: boolean;
}

export function Input({ hasError = false, className, ...props }: InputProps) {
  return (
    <input
      aria-invalid={hasError || undefined}
      className={cn(
        controlBase,
        hasError ? "border-danger" : "border-border hover:border-border-strong",
        className,
      )}
      {...props}
    />
  );
}

export interface TextareaProps extends ComponentPropsWithoutRef<"textarea"> {
  hasError?: boolean;
}

export function Textarea({
  hasError = false,
  className,
  ...props
}: TextareaProps) {
  return (
    <textarea
      aria-invalid={hasError || undefined}
      className={cn(
        controlBase,
        "min-h-36 resize-y",
        hasError ? "border-danger" : "border-border hover:border-border-strong",
        className,
      )}
      {...props}
    />
  );
}

export interface FieldErrorProps {
  id: string;
  message?: string;
}

export function FieldError({ id, message }: FieldErrorProps) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-danger">
      {message}
    </p>
  );
}
