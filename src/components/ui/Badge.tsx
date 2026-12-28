import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "default" | "accent" | "outline";

const variantClasses: Record<BadgeVariant, string> = {
  default: "border border-border bg-elevated text-secondary",
  accent: "border border-accent/30 bg-accent-soft text-accent",
  outline: "border border-border-strong bg-transparent text-secondary",
};

export interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

export function Badge({
  variant = "default",
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-2.5 py-1 font-mono text-xs font-medium",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
