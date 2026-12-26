"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useState,
  type AnimationEvent,
  type CSSProperties,
} from "react";
import ContactButton from "../ui/ContactButton";
import LanguageSwitcher from "./LanguageSwitcher";
import SocialLinks from "../ui/SocialLinks";
import { isNavLinkActive, navLinks } from "../../lib/navLinks";
import { useNavLocation } from "../../lib/useNavLocation";
import { localePath, type Locale } from "../../i18n/config";
import type { Dictionary } from "../../i18n/dictionaries";

/** `closing` keeps the panel in place until its closing animation is done. */
type MenuState = "closed" | "open" | "closing";

/** Position in the opening sequence, used for the delay in globals.css. */
const step = (i: number) => ({ "--menu-step": i }) as CSSProperties;

export default function MobileMenu({
  locale,
  name,
  t,
}: {
  locale: Locale;
  name: string;
  t: Dictionary["menu"];
}) {
  const { path, hash } = useNavLocation();
  const [state, setState] = useState<MenuState>("closed");
  const expanded = state === "open";
  const mounted = state !== "closed";

  /** The router skips the scroll when the address already has this hash. */
  const closeMenuAndScroll = (linkPath: string) => {
    setState("closing");
    const target = document.getElementById(linkPath.split("#")[1] ?? "");
    if (target && window.location.hash === `#${target.id}`) {
      requestAnimationFrame(() => target.scrollIntoView());
    }
  };

  const handlePanelAnimationEnd = (event: AnimationEvent<HTMLElement>) => {
    // Animations inside the panel also end up here.
    if (event.target !== event.currentTarget) return;

    setState((current) => (current === "closing" ? "closed" : current));
  };

  useEffect(() => {
    if (!expanded) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setState("closing");
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [expanded]);

  // The menu is only styled for phones (`md:hidden`). Close it when the screen
  // gets wider, such as when turning the phone, so the page can scroll again.
  useEffect(() => {
    if (!mounted) return;

    const wide = window.matchMedia("(min-width: 48rem)");
    const close = () => setState("closed");
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, [mounted]);

  return (
    <div className="relative z-120 md:hidden">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="mobile-menu-panel"
        aria-label={expanded ? t.close : t.open}
        className="mobile-menu-toggle relative z-210 block text-foreground transition-opacity duration-300 hover:opacity-50"
        onClick={() => setState(expanded ? "closing" : "open")}
      >
        <span className="mobile-menu-icon" aria-hidden>
          <span className="mobile-menu-line" />
          <span className="mobile-menu-line" />
          <span className="mobile-menu-line" />
        </span>
      </button>

      {mounted && (
        <nav
          id="mobile-menu-panel"
          className={`mobile-menu-panel mobile-menu-panel--${state} fixed inset-0 z-200 flex h-dvh flex-col justify-between gap-8 overflow-y-auto bg-background px-4 pt-5 pb-8`}
          onAnimationEnd={handlePanelAnimationEnd}
        >
          {/* Same place as the name in the header underneath. */}
          <span
            aria-hidden="true"
            className="text-xl leading-6 font-medium tracking-tight"
          >
            {name}
          </span>

          <ul className="flex flex-col">
            {navLinks.map((link, i) => {
              const active = isNavLinkActive(link.path, path, hash);
              const samePage = link.path.split("#")[0] === path;

              return (
                <li key={link.key} className="relative">
                  <span
                    aria-hidden="true"
                    style={step(i)}
                    className="mobile-menu-line-in absolute inset-x-0 top-0 h-px bg-foreground/15"
                  />
                  <Link
                    href={localePath(locale, link.path)}
                    className="flex items-center justify-between gap-4 py-4 transition-opacity duration-300 active:opacity-60"
                    aria-current={active ? "page" : undefined}
                    // To another page, the menu stays until that page is there
                    // and then wipes away as part of the page transition.
                    onClick={
                      samePage ? () => closeMenuAndScroll(link.path) : undefined
                    }
                  >
                    <span className="-my-1 overflow-hidden py-1">
                      <span
                        style={step(i)}
                        className="mobile-menu-label type-display flex items-center gap-3 text-4xl"
                      >
                        {t.links[link.key]}
                        {active && (
                          <span className="size-2 rounded-full bg-accent" />
                        )}
                      </span>
                    </span>
                    <span
                      style={step(i)}
                      className="mobile-menu-thumb relative h-14 w-20 shrink-0 overflow-hidden"
                    >
                      <Image
                        src={link.image}
                        alt=""
                        fill
                        sizes="10rem"
                        loading="eager"
                        className="object-cover"
                        style={{ objectPosition: link.imagePosition }}
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            style={step(navLinks.length)}
            className="mobile-menu-fade flex flex-wrap items-center justify-between gap-4"
          >
            <LanguageSwitcher t={t} className="w-full text-lg" />
            <ContactButton label={t.contact} />
            <SocialLinks
              className="flex gap-4"
              linkClassName="py-2 active:opacity-60"
            />
          </div>
        </nav>
      )}
    </div>
  );
}
