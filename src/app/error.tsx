"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <p className="font-mono text-xs tracking-wider text-danger uppercase">
          Error
        </p>
        <h1 className="mt-4 text-h1 tracking-tight text-primary">
          Something went wrong
        </h1>
        <p className="mt-4 max-w-prose text-body text-secondary">
          An unexpected error occurred while rendering this page.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button onClick={() => retry()} variant="primary" size="md">
            Try again
          </Button>
          <Button href="/" variant="secondary" size="md">
            Return home
          </Button>
        </div>
      </Container>
    </section>
  );
}
