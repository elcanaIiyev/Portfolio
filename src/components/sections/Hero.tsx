import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import type { Profile, SiteConfig } from "@/types/portfolio";

export interface HeroProps {
  profile: Profile;
  resumeLabel: SiteConfig["resumeLabel"];
}

export function Hero({ profile, resumeLabel }: HeroProps) {
  const eyebrow = [profile.role, profile.location].filter(Boolean).join(" · ");

  return (
    <section id="top" className="relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden="true"
        className="hero-atmosphere pointer-events-none absolute inset-0"
      />
      <Container className="relative">
        <div className="animate-fade-up max-w-3xl">
          {eyebrow ? (
            <p className="font-mono text-xs tracking-wider text-accent uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-4 text-display tracking-tight text-primary">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-prose text-body-lg text-secondary">
            {profile.tagline}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/#projects" variant="primary" size="md">
              View Projects
              <Icon name="arrow-right" className="size-4" />
            </Button>
            <Button href="/#contact" variant="secondary" size="md">
              Get in Touch
            </Button>
            <Button
              href={profile.resumeUrl}
              download
              variant="ghost"
              size="md"
            >
              <Icon name="download" className="size-4" />
              {resumeLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
