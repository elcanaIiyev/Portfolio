import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <p className="font-mono text-xs tracking-wider text-accent uppercase">
          404
        </p>
        <h1 className="mt-4 text-h1 tracking-tight text-primary">
          Page not found
        </h1>
        <p className="mt-4 max-w-prose text-body text-secondary">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-8">
          <Button href="/" variant="primary" size="md">
            Return home
          </Button>
        </div>
      </Container>
    </section>
  );
}
