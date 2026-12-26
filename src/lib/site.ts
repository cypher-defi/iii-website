// Canonical public origin, shared by metadata, sitemap, robots and the API routes.
// Trimmed because an env value pasted with a trailing newline broke every
// sitemap and robots.txt URL in production.
export const SITE_URL = (process.env.NEXT_PUBLIC_BASE_URL || "https://www.iii.cl")
  .trim()
  .replace(/\/+$/, "");

export const SITE_NAME = "Inversiones Industriales Ibarra";
