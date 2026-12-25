"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import ContactButton from "./ContactButton";
import SocialLinks from "./SocialLinks";
import { isNavLinkActive, navLinks } from "../lib/navLinks";
import { useNavLocation } from "../lib/useNavLocation";

/** Position in the opening sequence, used for the delay in globals.css. */
const step = (i: number) => ({ "--menu-step": i }) as CSSProperties;

export default function MobileMenu() {
  const { pathname, hash } = useNavLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const expanded = isOpen && !isClosing;

  const closeMenu = () => setIsClosing(true);

  /** The router skips the scroll when the address already has this hash. */
  const closeMenuAndScroll = (href: string) => {
    closeMenu();
    const target = document.getElementById(href.split("#")[1] ?? "");
    if (target && window.location.hash === `#${target.id}`) {
      requestAnimationFrame(() => target.scrollIntoView());
    }
  };

  const toggleMenu = () => {
    if (expanded) {
      closeMenu();
      return;
    }

    setIsClosing(false);
    setIsOpen(true);
  };

  const handlePanelAnimationEnd = (event: React.AnimationEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget || !isClosing) return;

    setIsOpen(false);
    setIsClosing(false);
  };

  useEffect(() => {
    if (!expanded) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsClosing(true);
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
    if (!isOpen) return;

    const wide = window.matchMedia("(min-width: 48rem)");
    const close = () => {
      setIsOpen(false);
      setIsClosing(false);
    };
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, [isOpen]);

  return (
    <div className="relative z-120 md:hidden">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="mobile-menu-panel"
        aria-label={expanded ? "Menu sluiten" : "Menu openen"}
        className="mobile-menu-toggle relative z-210 block text-foreground transition-opacity duration-300 hover:opacity-50"
        onClick={toggleMenu}
      >
        <span className="mobile-menu-icon" aria-hidden>
          <span className="mobile-menu-line" />
          <span className="mobile-menu-line" />
          <span className="mobile-menu-line" />
        </span>
      </button>

      {isOpen ? (
        <nav
          id="mobile-menu-panel"
          className={`mobile-menu-panel fixed inset-0 z-200 flex h-dvh flex-col justify-between gap-8 overflow-y-auto bg-background px-4 pt-5 pb-8 ${
            isClosing ? "mobile-menu-panel--closing" : "mobile-menu-panel--open"
          }`}
          onAnimationEnd={handlePanelAnimationEnd}
        >
          {/* Same place as the name in the header underneath. */}
          <span
            aria-hidden="true"
            className="text-xl leading-6 font-medium tracking-tight"
          >
            Jonah Kalkman
          </span>

          <ul className="flex flex-col">
            {navLinks.map((link, i) => {
              const active = isNavLinkActive(link.href, pathname, hash);
              const samePage = link.href.split("#")[0] === pathname;

              return (
                <li key={link.href} className="relative">
                  <span
                    aria-hidden="true"
                    style={step(i)}
                    className="mobile-menu-line-in absolute inset-x-0 top-0 h-px bg-foreground/15"
                  />
                  <Link
                    href={link.href}
                    className="flex items-center justify-between gap-4 py-4 transition-opacity duration-300 active:opacity-60"
                    aria-current={active ? "page" : undefined}
                    // To another page, the menu stays until that page is there
                    // and then wipes away as part of the page transition.
                    onClick={
                      samePage ? () => closeMenuAndScroll(link.href) : undefined
                    }
                  >
                    <span className="-my-1 overflow-hidden py-1">
                      <span
                        style={step(i)}
                        className="mobile-menu-label type-display flex items-center gap-3 text-4xl"
                      >
                        {link.label}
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
            <ContactButton />
            <SocialLinks
              className="flex gap-4"
              linkClassName="py-2 active:opacity-60"
            />
          </div>
        </nav>
      ) : null}
    </div>
  );
}
