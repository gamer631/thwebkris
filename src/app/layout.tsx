import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./figma-portfolio.css";

export const metadata: Metadata = {
  title: {
    default: "Pujan Raut — Developer",
    template: "%s — Pujan Raut",
  },
  description:
    "Pujan Raut is an independent developer from Nepal exploring AI, intelligent systems, software engineering and thoughtful digital experiences.",
  applicationName: "Pujan Raut Portfolio",
  openGraph: {
    type: "website",
    title: "Pujan Raut — Developer",
    description:
      "Building what comes next through software engineering, AI and research-driven experimentation.",
    siteName: "Pujan Raut",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pujan Raut — Developer",
    description: "Software, AI, intelligent systems and research.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080d0c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
