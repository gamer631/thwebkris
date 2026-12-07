import type { Metadata, Viewport } from "next";
import { BackgroundVideo } from "@/components/background-video";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Pujan Raut — Creative Developer",
    template: "%s — Pujan Raut",
  },
  description:
    "The portfolio of Pujan Raut — exploring software engineering, creative development and interactive technology.",
  applicationName: "Pujan Raut Portfolio",
  openGraph: {
    type: "website",
    title: "Pujan Raut — Creative Developer",
    description:
      "Digital experiences at the intersection of software, design and emerging technology.",
    siteName: "Pujan Raut",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pujan Raut — Creative Developer",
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
      <body>
        <BackgroundVideo />
        {children}
      </body>
    </html>
  );
}
