import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://thwebkris.vercel.app"),
  title: {
    default: "Krish Raut — Creative Developer",
    template: "%s — Krish Raut",
  },
  description:
    "The portfolio of Krish Raut — exploring software engineering, creative development and interactive technology.",
  applicationName: "Krish Raut Portfolio",
  openGraph: {
    type: "website",
    title: "Krish Raut — Creative Developer",
    description:
      "Digital experiences at the intersection of software, design and emerging technology.",
    siteName: "Krish Raut",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krish Raut — Creative Developer",
    description: "Software, design and interactive technology.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05060a",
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