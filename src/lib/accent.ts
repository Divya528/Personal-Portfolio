/**
 * One accent colour per domain:
 * emerald for email infrastructure, indigo for AI agents, amber (on slate navy) for SEO and data.
 */
export type Accent = "email" | "ai" | "data";

/** Class names are written out in full so Tailwind can find them. `hex` is for SVG strokes on dark panels. */
export const accents = {
  email: { text: "text-email-ink", soft: "bg-email-soft", line: "border-email-line", dot: "bg-email", hex: "#10B981" },
  ai: { text: "text-ai-ink", soft: "bg-ai-soft", line: "border-ai-line", dot: "bg-ai", hex: "#818CF8" },
  data: { text: "text-data-ink", soft: "bg-data-soft", line: "border-data-line", dot: "bg-data", hex: "#F59E0B" },
} satisfies Record<Accent, Record<string, string>>;
