import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SessionProvider } from "@/components/providers/session-provider";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "VASTUU — Pan-India AI-Powered Lost & Found Platform",
  description:
    "One India. One Network. Every Lost Item Deserves a Way Back. Nationwide AI-assisted discovery, LOSTPATH journey tracking, and verified recovery.",
  keywords: [
    "Lost and Found India",
    "VASTUU",
    "Lost Item Discovery",
    "Airport Lost and Found",
    "Railway Lost and Found",
    "AI Item Matching",
  ],
  authors: [{ name: "VASTUU Platform Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://plus.unsplash.com" crossOrigin="anonymous" />
      </head>
      <body className="flex min-h-screen flex-col bg-slate-50/50 font-sans text-slate-900 antialiased">
        <SessionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}
