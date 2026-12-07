import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader, SiteFooter } from "@/components/Chrome";
import { site } from "@/lib/site";

const jakarta = localFont({
  variable: "--font-jakarta",
  display: "swap",
  src: [
    { path: "../fonts/PlusJakartaSans-400.ttf", weight: "400" },
    { path: "../fonts/PlusJakartaSans-500.ttf", weight: "500" },
    { path: "../fonts/PlusJakartaSans-600.ttf", weight: "600" },
    { path: "../fonts/PlusJakartaSans-700.ttf", weight: "700" },
    { path: "../fonts/PlusJakartaSans-800.ttf", weight: "800" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Goalificus",
  description:
    "A complete life-management system that connects your Vision to your daily Tasks. Try it free for 7 days, then $19.99 once. For Mac, Windows and Linux.",
  openGraph: {
    title: "Goalificus",
    description: "The planner that knows why every Task matters. Try it free for 7 days, then $19.99 once.",
    url: site.url,
    siteName: "Goalificus",
    images: [{ url: "/img/ultrawide.png" }],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
