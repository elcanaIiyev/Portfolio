import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type HeadingLevel = 1 | 2 | 3 | 4;
export type HeadingSize = "display" | "h1" | "h2" | "h3";

const sizeClasses: Record<HeadingSize, string> = {
  display: "text-display tracking-tight",
  h1: "text-h1 tracking-tight",
  h2: "text-h2 tracking-tight",
  h3: "text-h3 tracking-tight",
};

export interface HeadingProps {
  level?: HeadingLevel;
  size?: HeadingSize;
  children: ReactNode;
  className?: string;
}

export function Heading({
  level = 2,
  size = "h2",
  children,
  className,
}: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag className={cn("text-primary", sizeClasses[size], className)}>
      {children}
    </Tag>
  );
}
