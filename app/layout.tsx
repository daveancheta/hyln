import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "HikeMate | Discover Mountains. Find Your Trail.",
    template: "%s | HikeMate",
  },
  description:
    "Discover breathtaking mountains, explore interactive 3D terrain, find hiking buddies, organize group adventures, plan trips, track expenses, and connect with a community of outdoor explorers.",
  applicationName: "HikeMate",
  keywords: [
    "HikeMate",
    "hiking app",
    "mountain exploration",
    "hiking trails",
    "find hiking buddies",
    "hiking community",
    "hiking trip planner",
    "3D mountain explorer",
    "outdoor adventures",
    "hiking events",
  ],
  authors: [{ name: "HikeMate" }],
  creator: "HikeMate",
  openGraph: {
    title: "HikeMate | Discover Mountains. Find Your Trail.",
    description:
      "Explore mountains, connect with fellow hikers, and plan your next outdoor adventure with HikeMate.",
    siteName: "HikeMate",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HikeMate | Discover Mountains. Find Your Trail.",
    description:
      "Find your trail, meet fellow adventurers, and explore the mountains with HikeMate.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
