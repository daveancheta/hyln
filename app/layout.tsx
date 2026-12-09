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
    default: "HYLN | Find Your Higher Ground",
    template: "%s | HYLN",
  },
  description:
    "Made for the miles that matter. Find your people, follow the feeling, and discover your higher ground with HYLN.",
  applicationName: "HYLN",
  keywords: [
    "HYLN",
    "hiking",
    "mountain adventures",
    "hiking community",
    "outdoor exploration",
  ],
  authors: [{ name: "HYLN" }],
  creator: "HYLN",
  openGraph: {
    title: "HYLN | Find Your Higher Ground",
    description: "Made for the miles that matter. Find your people and follow the feeling.",
    siteName: "HYLN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HYLN | Find Your Higher Ground",
    description: "Find your people. Follow the feeling. Discover your higher ground.",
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
