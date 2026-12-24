import type { Metadata } from "next";
import ArrowLink from "./components/ArrowLink";
import Button from "./components/Button";
import Footer from "./components/Footer";
import Header from "./components/Header";

export const metadata: Metadata = {
  title: "Pagina niet gevonden",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="container mx-auto flex flex-1 flex-col px-4 md:px-10">
        <Header />
        <section className="flex flex-1 flex-col items-start justify-center gap-6 py-16">
          <h1 className="type-display -ml-[0.03em] text-4xl md:text-6xl">
            Deze pagina bestaat niet
          </h1>
          <p className="max-w-[44ch] text-lg tracking-tight text-pretty md:text-xl">
            Misschien is de link verouderd of zit er een typefout in het adres.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href="/">Naar de homepage</Button>
            <ArrowLink href="/work" className="md:text-lg">
              Bekijk mijn werk
            </ArrowLink>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
