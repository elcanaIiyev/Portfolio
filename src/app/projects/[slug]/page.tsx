import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { TextLink } from "@/components/ui/TextLink";
import { getProjectBySlug, getProjects } from "@/lib/projects";

export function generateStaticParams() {
  return getProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const metaParts = [project.category, project.year, project.role].filter(
    Boolean,
  );

  return (
    <article className="py-16 md:py-24">
      <Container>
        <TextLink href="/#projects" className="text-sm">
          ← Back to projects
        </TextLink>

        <header className="mt-8 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted uppercase">
            {metaParts.length > 0 ? (
              <span>{metaParts.join(" · ")}</span>
            ) : null}
            {project.featured ? <Badge variant="accent">Featured</Badge> : null}
          </div>
          <h1 className="mt-4 text-h1 tracking-tight text-primary">
            {project.title}
          </h1>
          <Text size="lg" tone="secondary" className="mt-4 max-w-prose">
            {project.summary}
          </Text>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.live ? (
              <Button href={project.links.live} external variant="primary" size="md">
                View Live
                <Icon name="external-link" className="size-4" />
              </Button>
            ) : null}
            {project.links.repo ? (
              <Button
                href={project.links.repo}
                external
                variant={project.links.live ? "secondary" : "primary"}
                size="md"
              >
                <Icon name="github" className="size-4" />
                View on GitHub
                <Icon name="external-link" className="size-4" />
              </Button>
            ) : null}
          </div>
        </header>

        <div className="mt-12 overflow-hidden rounded-lg border border-border bg-surface">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            preload
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="aspect-video w-full object-cover"
          />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_18rem]">
          <div className="space-y-10">
            <div className="space-y-4">
              {project.description.map((paragraph, index) => (
                <Text key={index} size="base" tone="secondary" className="max-w-prose">
                  {paragraph}
                </Text>
              ))}
            </div>

            {project.architecture ? (
              <section aria-labelledby="architecture-heading" className="space-y-4">
                <h2
                  id="architecture-heading"
                  className="text-h3 tracking-tight text-primary"
                >
                  System Architecture
                </h2>
                <ArchitectureDiagram architecture={project.architecture} />
              </section>
            ) : null}

            {project.decisions && project.decisions.length > 0 ? (
              <section aria-labelledby="decisions-heading" className="space-y-4">
                <h2
                  id="decisions-heading"
                  className="text-h3 tracking-tight text-primary"
                >
                  Why This Stack & Trade-Offs
                </h2>
                <div className="grid gap-4">
                  {project.decisions.map((decision) => (
                    <Card key={decision.choice}>
                      <h3 className="text-sm font-semibold text-primary">
                        {decision.choice}
                      </h3>
                      <Text size="sm" tone="secondary" className="mt-2">
                        {decision.rationale}
                      </Text>
                    </Card>
                  ))}
                </div>
              </section>
            ) : null}

            {project.highlights.length > 0 ? (
              <section aria-labelledby="highlights-heading" className="space-y-4">
                <h2
                  id="highlights-heading"
                  className="text-h3 tracking-tight text-primary"
                >
                  Key Highlights
                </h2>
                <ul className="list-disc space-y-2 pl-5 text-body text-secondary">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="max-w-prose">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <aside className="space-y-4">
            <h2 className="font-mono text-xs tracking-wider text-muted uppercase">
              Technologies
            </h2>
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <li key={item}>
                  <Badge>{item}</Badge>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Container>
    </article>
  );
}
