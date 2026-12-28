import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { TextLink } from "@/components/ui/TextLink";
import type { Project } from "@/types/portfolio";

export interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected Work">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const metaLabel = [project.category, project.year]
            .filter(Boolean)
            .join(" · ");
          return (
            <Card
              key={project.slug}
              interactive
              className="flex flex-col overflow-hidden p-0 md:p-0"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="block overflow-hidden border-b border-border"
              >
                <Image
                  src={project.cover.src}
                  alt={project.cover.alt}
                  width={project.cover.width}
                  height={project.cover.height}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="aspect-video w-full object-cover transition-transform duration-200 motion-safe:hover:scale-102"
                />
              </Link>

              <div className="flex flex-1 flex-col p-4 md:p-6">
                <div className="flex items-center justify-between gap-2">
                  {metaLabel ? (
                    <span className="font-mono text-xs text-muted">
                      {metaLabel}
                    </span>
                  ) : (
                    <span />
                  )}
                  {project.featured ? (
                    <Badge variant="accent">Featured</Badge>
                  ) : null}
                </div>

              <h3 className="mt-3 text-h3 tracking-tight text-primary">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors duration-150 hover:text-accent"
                >
                  {project.title}
                </Link>
              </h3>

              <Text size="sm" tone="secondary" className="mt-2 flex-1">
                {project.summary}
              </Text>

              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <li key={item}>
                    <Badge variant="outline">{item}</Badge>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-4">
                {project.links.live ? (
                  <Button
                    href={project.links.live}
                    external
                    variant="primary"
                    size="sm"
                  >
                    Live Demo
                    <Icon name="external-link" className="size-3.5" />
                  </Button>
                ) : null}
                {project.links.repo ? (
                  <Button
                    href={project.links.repo}
                    external
                    variant={project.links.live ? "secondary" : "primary"}
                    size="sm"
                  >
                    <Icon name="github" className="size-4" />
                    View on GitHub
                    <Icon name="external-link" className="size-3.5" />
                  </Button>
                ) : null}
                <TextLink
                  href={`/projects/${project.slug}`}
                  className="text-sm"
                >
                  Details
                  <Icon name="arrow-right" className="size-4" />
                </TextLink>
              </div>
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
