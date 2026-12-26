import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SITE_URL, openGraph } from "./lib/site";
import "./globals.css";

const dmSans = localFont({
  src: [
    {
      path: "../public/fonts/DMSans-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/DMSans-Medium.woff",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-family-dm-sans",
});

// Renews the pages once a day, for the year in the footer.
export const revalidate = 86400;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jonah Kalkman | Freelance creative developer in Rotterdam",
    template: "%s | Jonah Kalkman",
  },
  description:
    "Freelance creative developer in Rotterdam. Ik bouw snelle websites en apps voor merken en bureaus met React, Next.js en React Native, van idee tot livegang.",
  // Relative, so every page points to its own address.
  alternates: { canonical: "./" },
  openGraph: openGraph(
    "home",
    "Jonah Kalkman, freelance creative developer in Rotterdam",
  ),
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="nl"
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
