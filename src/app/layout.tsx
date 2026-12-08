import type { Metadata, Viewport } from "next";
import { MotionEnhancements } from "@/components/motion-enhancements";
import "./globals.css";
import "./figma-portfolio.css";
import "./motion-enhancements.css";

export const metadata: Metadata = {
  title: { default: "Pujan Raut — Independent Developer", template: "%s — Pujan Raut" },
  description: "Pujan Raut is an independent developer from Nepal exploring AI, intelligent systems, product engineering, and thoughtful digital experiences.",
  applicationName: "Pujan Raut — Obsidian Signal",
  openGraph: {
    type: "website",
    title: "Pujan Raut — Independent Developer",
    description: "Useful technology. Thoughtfully made. Explore the practice, interests, and ideas of Pujan Raut.",
    siteName: "Pujan Raut",
  },
  twitter: { card: "summary_large_image", title: "Pujan Raut — Independent Developer", description: "AI, intelligent systems, product engineering, and research." },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080b0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <MotionEnhancements />
        {children}
      </body>
    </html>
  );
}
