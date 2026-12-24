import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

// Self-hosted variable fonts. next/font preloads them and sizes the fallback
// font to match, so text does not jump when the real font arrives.
const inter = localFont({
  src: "../fonts/inter-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
  fallback: ["Segoe UI", "Arial", "sans-serif"],
});
const jakarta = localFont({
  src: "../fonts/plus-jakarta-sans-latin.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-jakarta",
  fallback: ["Segoe UI", "Arial", "sans-serif"],
});
const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono-latin.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--font-jetbrains",
  fallback: ["ui-monospace", "Consolas", "monospace"],
});

const base = siteUrl();
const pageTitle = `${profile.name} — ${profile.title}`;

export const metadata: Metadata = {
  // Relative links in metadata (the Open Graph image) are resolved against this.
  ...(base ? { metadataBase: base } : {}),
  title: { default: pageTitle, template: `%s | ${profile.name}` },
  description: profile.description,
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  keywords: [
    "forward deployed engineer",
    "AI automation engineer",
    "AI agents",
    "KumoMTA",
    "email infrastructure",
    "email deliverability",
    "webhooks",
    "technical SEO automation",
    "Metta Divya",
  ],
  // A canonical address is only stated once the real domain is known.
  ...(base ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "profile",
    siteName: profile.name,
    title: pageTitle,
    description: profile.description,
    locale: "en_IN",
    firstName: "Divya",
    lastName: "Metta",
    ...(base ? { url: "/" } : {}),
  },
  twitter: { card: "summary_large_image", title: pageTitle, description: profile.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f9fafb",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable} antialiased`}>
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
