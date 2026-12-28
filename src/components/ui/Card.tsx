import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface CardProps {
  interactive?: boolean;
  children: ReactNode;
  className?: string;
}

export function Card({ interactive = false, children, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-md border border-border bg-surface p-4 shadow-sm md:p-6",
        interactive &&
          "transition-all duration-200 hover:border-border-strong hover:bg-elevated hover:shadow-glow",
        className,
      )}
    >
      {children}
    </div>
  );
}
