import "server-only";
import { cacheLife } from "next/cache";
import { z } from "zod";
import type { SocialLink } from "@/types/portfolio";

const githubRepoSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  html_url: z.url(),
  language: z.string().nullable(),
  stargazers_count: z.number(),
  pushed_at: z.string(),
  fork: z.boolean(),
});

const githubReposResponseSchema = z.array(githubRepoSchema);

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  pushedAt: string;
}

export function extractGitHubUsername(socials: SocialLink[]): string | null {
  const githubSocial = socials.find((social) => social.icon === "github");
  if (!githubSocial) return null;

  try {
    const parsed = new URL(githubSocial.href);
    const segment = parsed.pathname.split("/").filter(Boolean)[0];
    return segment ?? null;
  } catch {
    return null;
  }
}

export async function getRecentGitHubRepos(
  username: string,
): Promise<GitHubRepo[]> {
  "use cache";
  cacheLife("hours");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "portfolio-app",
    };

    const token = process.env.GITHUB_TOKEN?.trim();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=8&type=owner`,
      {
        headers,
        signal: controller.signal,
      },
    );

    if (!response.ok) {
      return [];
    }

    const raw: unknown = await response.json();
    const parsed = githubReposResponseSchema.safeParse(raw);
    if (!parsed.success) {
      return [];
    }

    return parsed.data
      .filter((repo) => !repo.fork)
      .slice(0, 4)
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        url: repo.html_url,
        language: repo.language,
        stars: repo.stargazers_count,
        pushedAt: repo.pushed_at,
      }));
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}
