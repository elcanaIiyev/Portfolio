import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type TextSize = "lg" | "base" | "sm" | "xs";
export type TextTone = "primary" | "secondary" | "muted";

const sizeClasses: Record<TextSize, string> = {
  lg: "text-body-lg",
  base: "text-body",
  sm: "text-sm",
  xs: "text-xs",
};

const toneClasses: Record<TextTone, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  muted: "text-muted",
};

export interface TextProps {
  size?: TextSize;
  tone?: TextTone;
  children: ReactNode;
  className?: string;
}

export function Text({
  size = "base",
  tone = "secondary",
  children,
  className,
}: TextProps) {
  return (
    <p className={cn(sizeClasses[size], toneClasses[tone], className)}>
      {children}
    </p>
  );
}
