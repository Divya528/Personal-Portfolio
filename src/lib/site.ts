/**
 * The site's public address, or null when it is not known yet.
 *
 * SITE_URL wins. On Vercel, the project's production domain is used when
 * SITE_URL is not set. Locally there is no real address, so canonical links
 * and the sitemap are left out rather than pointing at a made-up domain.
 */
export function siteUrl(): URL | null {
  const explicit = process.env.SITE_URL?.trim();
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const raw = explicit || (vercel ? `https://${vercel}` : "");
  if (!raw) return null;
  try {
    return new URL(raw);
  } catch {
    return null;
  }
}

/** Serialises structured data for a script tag without letting "<" end the tag early. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
