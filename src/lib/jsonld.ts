import { siteUrl } from "@/lib/site";
import type { Profile } from "@/types/portfolio";

export function buildPersonJsonLd(profile: Profile) {
  const [city, country] = profile.location.split(",").map((part) => part.trim());
  const sameAs = profile.socials
    .map((social) => social.href)
    .filter((href) => href.startsWith("http"));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    description: profile.tagline,
    email: `mailto:${profile.email}`,
    ...(profile.role ? { jobTitle: profile.role } : {}),
    ...(city || country
      ? {
          address: {
            "@type": "PostalAddress",
            ...(city ? { addressLocality: city } : {}),
            ...(country ? { addressCountry: country } : {}),
          },
        }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}
