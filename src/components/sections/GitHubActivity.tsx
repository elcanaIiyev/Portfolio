import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { TextLink } from "@/components/ui/TextLink";
import { extractGitHubUsername, getRecentGitHubRepos } from "@/lib/github";
import type { SocialLink } from "@/types/portfolio";

export interface GitHubActivityProps {
  socials: SocialLink[];
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatUpdatedDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return "";
  return dateFormatter.format(parsed);
}

export async function GitHubActivity({ socials }: GitHubActivityProps) {
  const username = extractGitHubUsername(socials);
  const githubProfileUrl = socials.find((s) => s.icon === "github")?.href;

  if (!username || !githubProfileUrl) {
    return null;
  }

  const repos = await getRecentGitHubRepos(username);

  return (
    <Section
      id="github"
      eyebrow="Open Source & Activity"
      title="Recent GitHub Repositories"
    >
      {repos.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {repos.map((repo) => (
            <Card key={repo.id} interactive className="flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-primary transition-colors duration-150 hover:text-accent"
                >
                  <Icon name="github" className="size-4 shrink-0 text-muted" />
                  <span>{repo.name}</span>
                  <Icon
                    name="external-link"
                    className="size-3.5 shrink-0 text-muted"
                  />
                </a>
                {repo.stars > 0 ? (
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-muted">
                    <Icon name="star" className="size-3.5 text-accent" />
                    {repo.stars}
                  </span>
                ) : null}
              </div>

              {repo.description ? (
                <Text size="sm" tone="secondary" className="mt-2 flex-1">
                  {repo.description}
                </Text>
              ) : (
                <Text size="sm" tone="muted" className="mt-2 flex-1">
                  Public repository on GitHub.
                </Text>
              )}

              <div className="mt-4 flex items-center justify-between gap-2 pt-2">
                {repo.language ? (
                  <Badge variant="outline">{repo.language}</Badge>
                ) : (
                  <span />
                )}
                <span className="font-mono text-xs text-muted">
                  Updated {formatUpdatedDate(repo.pushedAt)}
                </span>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <Text size="sm" tone="secondary">
              Explore public repositories and recent commits directly on GitHub.
            </Text>
            <TextLink href={githubProfileUrl} external className="text-sm">
              <Icon name="github" className="size-4" />
              @{username}
              <Icon name="external-link" className="size-3.5" />
            </TextLink>
          </div>
        </Card>
      )}

      {repos.length > 0 ? (
        <div className="mt-6">
          <TextLink href={githubProfileUrl} external className="text-sm">
            <Icon name="github" className="size-4" />
            View all repositories on GitHub (@{username})
            <Icon name="external-link" className="size-3.5" />
          </TextLink>
        </div>
      ) : null}
    </Section>
  );
}
