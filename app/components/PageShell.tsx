import type { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";
import type { Locale } from "../i18n/config";

/** Header, content and footer of a page. */
export default function PageShell({
  locale,
  children,
  mainClassName = "",
}: {
  locale: Locale;
  children: ReactNode;
  mainClassName?: string;
}) {
  return (
    // Clipped, because full-width sections are wider than the page when the
    // browser shows a scrollbar.
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <Header locale={locale} />
      <main
        className={`container mx-auto flex-1 px-4 md:px-10 ${mainClassName}`}
      >
        {children}
      </main>
      <Footer locale={locale} />
    </div>
  );
}
