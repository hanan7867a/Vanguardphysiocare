// Set NEXT_PUBLIC_SITE_URL to the live domain (e.g. https://example.com) when publishing,
// so canonical links, the sitemap and social previews use the real address.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.vanguardphysiocare.com").replace(/\/$/, "");
