// Set NEXT_PUBLIC_SITE_URL to the live domain (e.g. https://example.com) when publishing,
// so canonical links, the sitemap and social previews use the real address.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.vanguardphysiocare.com").replace(/\/$/, "");

/** Absolute URL for a site path such as "/fees/". */
export const absoluteUrl = (path: string) => `${siteUrl}${path}`;

/** Business name: used in every <title>, og:site_name and the structured data. Also shown in the footer. */
export const siteName = "Vanguard Physio Care";
export const doctorName = "Dr. Ahsan Ul Haq";

export const phoneDisplay = "03478090382";
export const phoneInternational = "923478090382";
export const phoneHref = `tel:+${phoneInternational}`;
export const email = "arslanjaved361@gmail.com";
export const whatsappUrl = `https://wa.me/${phoneInternational}?text=${encodeURIComponent(
  "Hello Dr. Ahsan Ul Haq, I would like to enquire about a home physiotherapy appointment in Lahore."
)}`;

export const sessionFee = "Rs. 3,000";
export const photo = "/images/dr-ahsan-ul-haq.jpg";
export const photoSize = { width: 1165, height: 1350 };

/** Date the page content was last changed, used as the sitemap lastmod. Update it when you edit a page. */
export const contentUpdated = "2026-12-09";
