import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale } from "./app/i18n/config";

/**
 * All pages are in app/[lang], but the default language is served without it in
 * the address: /work shows /nl/work, and /nl/work redirects to /work.
 *
 * Don't move this to the rewrites of next.config.ts. Vercel doesn't apply those
 * to the homepage when navigating within the site.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const [, first] = url.pathname.split("/");

  if (first === defaultLocale) {
    url.pathname = url.pathname.slice(first.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (hasLocale(first)) return NextResponse.next();

  url.pathname = `/${defaultLocale}${url.pathname}`;
  return NextResponse.rewrite(url);
}

// Only pages: skips Next.js's own files and everything with an extension.
export const config = { matcher: ["/((?!_next/|.*\\.).*)"] };
