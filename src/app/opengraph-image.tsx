import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chips = [
  { label: "AI Agents", border: "#818CF8", color: "#A5B4FC" },
  { label: "Email Infrastructure", border: "#10B981", color: "#34D399" },
  { label: "SEO & Data Pipelines", border: "#F59E0B", color: "#FBBF24" },
];

/** The preview image shown when the site is shared. Text only, no photo. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#090D16",
          color: "#F9FAFB",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 16,
              background: "#F9FAFB",
              color: "#090D16",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            {profile.monogram}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 600 }}>{profile.name}</div>
            <div style={{ fontSize: 22, color: "#9CA3AF" }}>{profile.title}</div>
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 50, fontWeight: 700, lineHeight: 1.15 }}>{profile.headline}</div>

        <div style={{ display: "flex", gap: 16, fontSize: 22 }}>
          {chips.map((chip) => (
            <div key={chip.label} style={{ display: "flex", padding: "10px 20px", borderRadius: 10, border: `1px solid ${chip.border}`, color: chip.color }}>
              {chip.label}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
