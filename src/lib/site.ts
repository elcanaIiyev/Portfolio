import { z } from "zod";

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit;

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd}`;

  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) return `https://${vercelPreview}`;

  return "http://localhost:3000";
}

export const siteUrl = z
  .url()
  .catch("http://localhost:3000")
  .parse(resolveSiteUrl());

// Must mirror --bg-base in src/app/globals.css (Viewport API requires a literal).
export const themeColor = "#0a0a0b";
