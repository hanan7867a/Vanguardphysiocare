import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import { siteName, siteUrl } from "./site";
import { SiteFooter, SiteHeader, StickyCtas } from "./components/chrome";
import "./globals.css";

// Self-hosted at build time: no render-blocking request to Google Fonts
const bodyFont = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-body" });
const headingFont = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-heading" });

// Fallbacks only: every page sets its own title, description and canonical through pageMetadata() in app/lib/seo.ts.
const title = `Home Physiotherapist in Lahore | ${siteName}`;
const description =
  "Home physiotherapist in Lahore: Dr. Ahsan Ul Haq (DPT) treats back pain, stroke, post-surgery and ACL rehab at your home. Rs. 3,000. Book on WhatsApp.";

// Dark is the default on every new visit. A Light choice lasts only for the current visit (sessionStorage);
// any old saved choice from localStorage is cleared. Runs before paint so there is no flash.
const themeScript = `(function(){var t='dark';try{localStorage.removeItem('theme');var s=sessionStorage.getItem('theme');if(s==='light'||s==='dark')t=s;}catch(e){}document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='light'?'#ffffff':'#061423');})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${siteName}` },
  description,
  // Each page sets its own canonical URL and Open Graph URL through pageMetadata() in app/lib/seo.ts.
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName,
    title,
    description,
    images: [
      {
        url: "/images/dr-ahsan-ul-haq.jpg",
        width: 1165,
        height: 1350,
        alt: "Dr. Ahsan Ul Haq, home physiotherapist in Lahore"
      }
    ]
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/dr-ahsan-ul-haq.jpg"] },
  robots: { index: true, follow: true },
  category: "health"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#061423"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-PK" data-theme="dark" className={`${bodyFont.variable} ${headingFont.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <StickyCtas />
      </body>
    </html>
  );
}
