import Link from "next/link";
import { ActiveNavLinks } from "@/components/layout/ActiveNavLinks";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { MobileNavToggle } from "@/components/layout/MobileNavToggle";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { portfolio } from "@/data/portfolio";

export function Header() {
  const { profile, site, projects, skills, education } = portfolio;

  const paletteProjects = projects.map((project) => ({
    slug: project.slug,
    title: project.title,
    category: project.category,
    repo: project.links.repo,
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-canvas/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="rounded-sm text-sm font-semibold tracking-tight text-primary transition-colors duration-150 hover:text-accent"
        >
          {profile.name}
        </Link>

        <div className="flex items-center gap-2">
          <nav aria-label="Primary" className="hidden items-center lg:flex">
            <ActiveNavLinks items={site.navigation} />
          </nav>

          <CommandPalette
            profile={{
              name: profile.name,
              location: profile.location,
              tagline: profile.tagline,
              email: profile.email,
              resumeUrl: profile.resumeUrl,
              socials: profile.socials,
            }}
            navigation={site.navigation}
            projects={paletteProjects}
            skills={skills}
            education={education}
          />

          <Button
            href={profile.resumeUrl}
            download
            variant="secondary"
            size="sm"
            className="hidden lg:inline-flex"
          >
            <Icon name="download" className="size-4" />
            {site.resumeLabel}
          </Button>

          <MobileNavToggle
            items={site.navigation}
            resume={{ href: profile.resumeUrl, label: site.resumeLabel }}
          />
        </div>
      </Container>
    </header>
  );
}
