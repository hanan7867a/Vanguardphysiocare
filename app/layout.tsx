import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import { siteUrl } from "./site";
import "./globals.css";

// Self-hosted at build time: no render-blocking request to Google Fonts
const bodyFont = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-body" });
const headingFont = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-heading" });

const title = "Physiotherapist in Lahore | Home Physiotherapy by Dr. Ahsan Ul Haq (DPT)";
const description =
  "Looking for a physiotherapist in Lahore? Dr. Ahsan Ul Haq (DPT) provides physiotherapy at home in Model Town, Johar Town, Gulberg, Township, Iqbal Town and nearby areas — back pain, neck pain, sciatica, stroke, ACL and post-operative rehab. Rs. 3,000 per session.";

// Dark is the default on every new visit. A Light choice lasts only for the current visit (sessionStorage);
// any old saved choice from localStorage is cleared. Runs before paint so there is no flash.
const themeScript = `(function(){var t='dark';try{localStorage.removeItem('theme');var s=sessionStorage.getItem('theme');if(s==='light'||s==='dark')t=s;}catch(e){}document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='light'?'#ffffff':'#061423');})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Dr. Ahsan Ul Haq" },
  description,
  keywords: [
    "physiotherapist in Lahore",
    "physiotherapy Lahore",
    "best physiotherapist Lahore",
    "home physiotherapy Lahore",
    "physiotherapist at home Lahore",
    "physiotherapy home visit Lahore",
    "Dr. Ahsan Ul Haq",
    "DPT physiotherapist Lahore",
    "back pain physiotherapy Lahore",
    "neck pain physiotherapy",
    "frozen shoulder physiotherapy",
    "stroke rehabilitation Lahore",
    "cerebral palsy physiotherapy",
    "post-operative rehabilitation",
    "sciatica physiotherapy",
    "ACL rehabilitation Lahore",
    "physiotherapy Johar Town",
    "physiotherapy Model Town",
    "physiotherapy Gulberg"
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "/",
    siteName: "Dr. Ahsan Ul Haq — Home Physiotherapy",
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
      <body>{children}</body>
    </html>
  );
}
