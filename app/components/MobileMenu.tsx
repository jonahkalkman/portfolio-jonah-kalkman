"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { isNavLinkActive, navLinks } from "../lib/navLinks";
import { useNavLocation } from "../lib/useNavLocation";
import { linkActive, linkHoverLine } from "../lib/linkStyles";
import ColorModeSwitchLoader from "./ColorModeSwitchLoader";

export default function MobileMenu() {
  const { pathname, hash } = useNavLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const closeMenu = () => setIsClosing(true);

  const toggleMenu = () => {
    if (isOpen) {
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
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <div className="relative z-120 md:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu-panel"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        className="mobile-menu-toggle relative z-210 text-foreground hover:opacity-50 transition-opacity duration-300"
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
          className={`fixed inset-0 z-200 flex min-h-dvh flex-col bg-background px-4 pt-24 pb-8 ${
            isClosing ? "mobile-menu-panel--closing" : "mobile-menu-panel--open"
          }`}
          onAnimationEnd={handlePanelAnimationEnd}
        >
          <div className="flex flex-1 flex-col items-center justify-center gap-8">
            {navLinks.map((link) => {
              const active = isNavLinkActive(link.href, pathname, hash);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`mobile-menu-link text-2xl ${linkHoverLine} ${active ? linkActive : ""}`}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mobile-menu-link">
              <ColorModeSwitchLoader />
            </div>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
