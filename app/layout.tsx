import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Image from "next/image";
import Script from "next/script";
import type { ReactNode } from "react";
import { profile } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const description = `${profile.name}: music, product design, writing and tea.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://scmhall.blog"),
  title: profile.name,
  description,
  openGraph: {
    title: profile.name,
    description,
    url: "/",
    type: "website",
    images: [profile.image],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1f28",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="relative min-h-full overflow-x-hidden antialiased">
        <div aria-hidden="true" className="fixed inset-0 -z-10">
          <Image
            src={profile.image}
            alt=""
            fill
            quality={30}
            sizes="100vw"
            className="scale-125 object-cover opacity-30 blur-3xl"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-900/90 to-ink-950" />
        </div>

        {children}

        {/* Umami: no cookies. One ID for all three sites, told apart by tag. Only counts the live domain. */}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="56fe9567-faf3-404c-b0c4-7ff2a4678690"
          data-domains="scmhall.blog"
          data-tag="home"
        />
      </body>
    </html>
  );
}
