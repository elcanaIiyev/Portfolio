import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-16 py-16 md:py-24", className)}
    >
      <Container>
        {eyebrow || title || description ? (
          <div className="mb-12 max-w-2xl">
            {eyebrow ? (
              <p className="font-mono text-xs tracking-wider text-accent uppercase">
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2 className="mt-2 text-h2 tracking-tight text-primary">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-4 max-w-prose text-body text-secondary">
                {description}
              </p>
            ) : null}
          </div>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
