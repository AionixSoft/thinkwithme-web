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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://thinkwithme.app";

export const metadata: Metadata = {
  title: {
    default: "Think With Me — AI-Powered Voice Assistant for Windows",
    template: "%s | Think With Me",
  },
  description:
    "Capture your voice, transcribe instantly, and get AI answers in real-time. Stealth mode, multi-provider AI, and seamless workflow integration.",
  keywords: [
    "AI",
    "voice assistant",
    "transcription",
    "Windows",
    "productivity",
    "OpenAI",
    "Claude",
    "Gemini",
    "speech to text",
  ],
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Think With Me",
    title: "Think With Me — AI-Powered Voice Assistant for Windows",
    description:
      "Speak naturally. Get instant transcription and AI-powered answers from OpenAI, Claude, or Gemini.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Think With Me",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Think With Me — AI-Powered Voice Assistant for Windows",
    description:
      "Speak naturally. Get instant transcription and AI-powered answers from OpenAI, Claude, or Gemini.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
