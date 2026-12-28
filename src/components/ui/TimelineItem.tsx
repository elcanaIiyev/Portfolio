import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TimelineItemProps {
  period: string;
  title: string;
  org: string;
  meta?: string;
  children?: ReactNode;
  className?: string;
}

export function TimelineItem({
  period,
  title,
  org,
  meta,
  children,
  className,
}: TimelineItemProps) {
  return (
    <article
      className={cn(
        "grid gap-3 border-l border-border pl-6 md:grid-cols-[12rem_1fr] md:gap-8 md:border-l-0 md:pl-0",
        className,
      )}
    >
      <div className="font-mono text-xs tracking-wider text-muted uppercase md:pt-1">
        {period}
      </div>
      <div className="space-y-3">
        <div>
          <h3 className="text-h3 tracking-tight text-primary">{title}</h3>
          <p className="mt-1 text-sm text-secondary">
            <span>{org}</span>
            {meta ? <span className="text-muted"> · {meta}</span> : null}
          </p>
        </div>
        {children}
      </div>
    </article>
  );
}
