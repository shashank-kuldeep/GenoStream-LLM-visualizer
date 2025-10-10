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
  title: "AI Assistant Flow Visualizer",
  description: "Real-time AI workflow visualization with interactive tool execution flow. Built with Next.js, ReactFlow, and TypeScript.",
  keywords: ["AI", "workflow", "visualization", "ReactFlow", "Next.js", "TypeScript", "real-time", "chat", "assistant"],
  authors: [{ name: "Kuldeep AI Team" }],
  creator: "Kuldeep AI",
  publisher: "Kuldeep AI",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kuldeep-ai.vercel.app",
    title: "AI Assistant Flow Visualizer",
    description: "Real-time AI workflow visualization with interactive tool execution flow",
    siteName: "AI Assistant Flow Visualizer",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI Assistant Flow Visualizer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Assistant Flow Visualizer",
    description: "Real-time AI workflow visualization with interactive tool execution flow",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#6366f1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
