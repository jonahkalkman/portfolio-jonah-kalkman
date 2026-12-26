import type { Metadata } from "next";
import localFont from "next/font/local";
import { locales } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import { readLocale } from "../i18n/readLocale";
import { SITE_URL } from "../lib/site";
import "../globals.css";

const dmSans = localFont({
  src: [
    {
      path: "../../public/fonts/DMSans-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/DMSans-Medium.woff",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-family-dm-sans",
});

// Renews the pages once a day, for the year in the footer.
export const revalidate = 86400;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { site } = getDictionary(await readLocale(params));

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: site.title, template: `%s | ${site.name}` },
    description: site.description,
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const locale = await readLocale(params);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
