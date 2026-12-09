import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";

// Self-hosted at build time: no render-blocking request to Google Fonts
const bodyFont = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-body" });
const headingFont = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-heading" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff"
};

export const metadata: Metadata = {
  title: "Dr. Ahsan Ul Haq | Home Physiotherapy in Lahore",
  description:
    "Home physiotherapy in Lahore with Dr. Ahsan Ul Haq, Doctor of Physical Therapy. Enquire about rehabilitation for back pain, stroke, ACL recovery and more.",
  openGraph: {
    title: "Dr. Ahsan Ul Haq | Home Physiotherapy in Lahore",
    description:
      "Personalized home physiotherapy and rehabilitation services in selected areas of Lahore.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${headingFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
