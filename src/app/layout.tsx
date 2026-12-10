import type { Metadata, Viewport } from "next";
import { Assistant, Frank_Ruhl_Libre } from "next/font/google";

import { siteConfig } from "@/config/site";
import "./globals.css";

const bodyFont = Assistant({
  variable: "--font-body",
  subsets: ["hebrew", "latin"],
  display: "swap",
});

const displayFont = Frank_Ruhl_Libre({
  variable: "--font-display-face",
  subsets: ["hebrew", "latin"],
  weight: ["500", "700"],
  display: "swap",
});

const defaultTitle = `${siteConfig.name} | ${siteConfig.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: defaultTitle, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: defaultTitle,
    description: siteConfig.description,
    url: "/",
    images: [{ url: "/images/hero-breakfast.jpg", width: 1800, height: 1200, alt: "שולחן ארוחת בוקר בהיר עם פירות טריים" }],
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: siteConfig.description },
};

export const viewport: Viewport = {
  themeColor: "#f8f5fb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className={`${bodyFont.variable} ${displayFont.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[60] focus:rounded-lg focus:bg-forest focus:px-4 focus:py-3 focus:text-white"
        >
          דילוג לתוכן הראשי
        </a>
        {children}
      </body>
    </html>
  );
}
