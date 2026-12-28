import { portfolio } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";

export function getProjects(): Project[] {
  return portfolio.projects;
}

export function getFeaturedProjects(): Project[] {
  return portfolio.projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return portfolio.projects.find((project) => project.slug === slug);
}
