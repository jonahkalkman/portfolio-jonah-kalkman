import type { NextConfig } from "next";
import { defaultLocale, locales } from "./app/i18n/config";

const prefixed = locales.filter((locale) => locale !== defaultLocale);

const nextConfig: NextConfig = {
  experimental: {
    viewTransition: true,
  },
  // All pages are in app/[lang]. The default language is served without it in
  // the address, so /work shows /nl/work.
  rewrites: async () => [
    { source: "/", destination: `/${defaultLocale}` },
    {
      source: `/:path((?!(?:${prefixed.join("|")})(?:/|$)|_next/).+)`,
      destination: `/${defaultLocale}/:path`,
    },
  ],
  redirects: async () => [
    {
      source: `/${defaultLocale}/:path*`,
      destination: "/:path*",
      permanent: true,
    },
  ],
};

export default nextConfig;
