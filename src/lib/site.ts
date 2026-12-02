/**
 * Canonical site origin used for absolute URLs in metadata, Open Graph tags,
 * JSON-LD structured data, and the sitemap. Prefers NEXT_PUBLIC_SITE_URL, then
 * Vercel's automatic production/preview URL, and defaults to the live domain.
 */
function normalizeOrigin(raw: string): URL {
  const trimmed = raw.trim();
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  return new URL(withProtocol);
}

const configured =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL;

export const SITE_URL = normalizeOrigin(configured || "https://talhamasood.dev");
