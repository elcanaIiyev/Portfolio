import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const alt = portfolio.seo.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// next/og ImageResponse (Satori) does not load CSS files and requires inline style objects.
// Values mirror DESIGN_SYSTEM.md semantic tokens (--bg-base, --text-primary, --text-secondary, --accent, --border).
const ogTokens = {
  bgBase: "#0a0a0b",
  bgSurface: "#111113",
  textPrimary: "#ededef",
  textSecondary: "#a1a1aa",
  accent: "#4f8cff",
  border: "#27272a",
} as const;

export default function OpenGraphImage() {
  const { profile } = portfolio;
  const topLabel = profile.role || profile.location;
  const bottomLeft = profile.role ? profile.location : profile.email;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: ogTokens.bgBase,
          color: ogTokens.textPrimary,
          border: `1px solid ${ogTokens.border}`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: ogTokens.accent,
          }}
        >
          <span>{topLabel}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.45,
              color: ogTokens.textSecondary,
              maxWidth: "960px",
            }}
          >
            {profile.tagline}
          </div>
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
          <span>{bottomLeft}</span>
          <span style={{ color: ogTokens.accent }}>Portfolio</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
