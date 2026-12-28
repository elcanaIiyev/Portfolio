import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";
import { getProjectBySlug, getProjects } from "@/lib/projects";

export const alt = "Project Case Study";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return getProjects().map((project) => ({
    slug: project.slug,
  }));
}

// next/og ImageResponse (Satori) requires inline style objects.
// Values mirror DESIGN_SYSTEM.md semantic tokens.
const ogTokens = {
  bgBase: "#0a0a0b",
  bgSurface: "#111113",
  bgElevated: "#18181b",
  textPrimary: "#ededef",
  textSecondary: "#a1a1aa",
  accent: "#4f8cff",
  accentSoft: "rgba(79, 140, 255, 0.14)",
  border: "#27272a",
} as const;

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const { profile } = portfolio;

  const eyebrow = [project?.category, project?.role]
    .filter(Boolean)
    .join(" · ") || "Project Case Study";
  const title = project?.title ?? profile.name;
  const summary = project?.summary ?? profile.tagline;
  const tech = project?.tech.slice(0, 5) ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px",
          backgroundColor: ogTokens.bgBase,
          color: ogTokens.textPrimary,
          border: `1px solid ${ogTokens.border}`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: ogTokens.accent,
          }}
        >
          <span>{eyebrow}</span>
          <span style={{ color: ogTokens.textSecondary, fontSize: 18 }}>
            Case Study
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.45,
              color: ogTokens.textSecondary,
              maxWidth: "980px",
            }}
          >
            {summary}
          </div>

          {tech.length > 0 ? (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "8px" }}>
              {tech.map((item) => (
                <span
                  key={item}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "6px",
                    border: `1px solid ${ogTokens.border}`,
                    backgroundColor: ogTokens.bgElevated,
                    color: ogTokens.textPrimary,
                    fontSize: 18,
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "24px",
            borderTop: `1px solid ${ogTokens.border}`,
            fontSize: 20,
            color: ogTokens.textSecondary,
          }}
        >
          <span>{profile.name}</span>
          <span style={{ color: ogTokens.accent }}>{profile.location}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
