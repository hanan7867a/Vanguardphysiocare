/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Every page URL ends in "/" (e.g. /fees/). Requests without the slash get a permanent redirect.
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30
  },
  // Likely guesses at old or short URLs, sent permanently to the real pages.
  async redirects() {
    return [
      { source: "/home-physiotherapy", destination: "/home-physiotherapy-lahore/", permanent: true },
      { source: "/services/pain-relief", destination: "/services/pain-relief-physiotherapy-lahore/", permanent: true },
      { source: "/services/neuro-rehabilitation", destination: "/services/neurological-rehabilitation-lahore/", permanent: true },
      { source: "/services/post-surgery-recovery", destination: "/services/post-surgery-acl-rehabilitation-lahore/", permanent: true },
      { source: "/fee", destination: "/fees/", permanent: true },
      { source: "/faqs", destination: "/faq/", permanent: true }
    ];
  }
};

export default nextConfig;
