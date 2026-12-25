"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { heroImage, heroImageCrop } from "../lib/heroImage";
import { playRasterReveal } from "../lib/rasterReveal";
import { prefersReducedMotion } from "../lib/reducedMotion";
import { useIsNavigation } from "../lib/useIsNavigation";

type Phase = "pending" | "moving" | "done";

/** Instant, because the page itself scrolls smoothly (globals.css). */
const jumpToTop = () => window.scrollTo({ top: 0, behavior: "instant" });

/** A fresh link to a section, like /#services, opens there. A reload doesn't. */
const opensAtSection = () => {
  const [entry] = performance.getEntriesByType(
    "navigation",
  ) as PerformanceNavigationTiming[];

  return (
    entry?.type !== "reload" &&
    document.getElementById(window.location.hash.slice(1)) !== null
  );
};

const nextFrame = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/**
 * Wraps the page. Shows a white load screen on which the hero image builds up
 * from coarse blocks (WebGL), then flies that image into its place in the hero
 * and reveals the rest. Only plays when the site is opened or reloaded on this
 * page, not when navigating to it from another page.
 * Styling of the hidden/visible states lives in globals.css (`data-intro`).
 */
export default function HeroIntro({ children }: { children: ReactNode }) {
  const isNavigation = useIsNavigation();
  // Keeps the value of the first render.
  const [skipIntro] = useState(isNavigation);
  const [phase, setPhase] = useState<Phase>(skipIntro ? "done" : "pending");
  const [showOverlay, setShowOverlay] = useState(!skipIntro);
  const wrapRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (skipIntro) return;

    let cancelled = false;
    const animations: Animation[] = [];
    let cancelReveal = () => {};
    let followFrame = 0;

    const unlockScroll = () => {
      document.body.style.overflow = "";
      window.history.scrollRestoration = "auto";
    };
    /** Shows the page without (the rest of) the intro. */
    const showPage = () => {
      setPhase("done");
      setShowOverlay(false);
      unlockScroll();
    };

    const run = async () => {
      if (opensAtSection()) return showPage();

      // After a reload the browser returns to the old scroll position. The hero,
      // and so the place the photo flies to, would then be out of view.
      window.history.scrollRestoration = "manual";
      jumpToTop();

      const box = boxRef.current;
      const bg = bgRef.current;
      const img = box?.querySelector("img");
      if (prefersReducedMotion() || !box || !bg || !img) return showPage();

      document.body.style.overflow = "hidden";

      // Hold the load screen until the image is ready.
      await img.decode().catch(() => {});
      if (cancelled) return;

      const canvas = canvasRef.current;
      const reveal = canvas && playRasterReveal(canvas, img, 900);
      if (reveal) {
        cancelReveal = reveal.cancel;
        await reveal.finished;
        if (cancelled) return;
        // Swap the finished canvas for the identical real image.
        img.style.opacity = "1";
        animations.push(
          canvas.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 150,
            fill: "forwards",
          }),
        );
      } else {
        // No WebGL: simply fade the image in.
        const fadeIn = img.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 600,
          fill: "forwards",
        });
        animations.push(fadeIn);
        await fadeIn.finished.catch(() => {});
        if (cancelled) return;
      }

      const target = wrapRef.current?.querySelector("[data-hero-image]");
      if (!target) return showPage();

      // The browser can still have scrolled in the meantime.
      if (window.scrollY > 0) {
        jumpToTop();
        // Give the parallax of the hero photo time to follow.
        await nextFrame();
        await nextFrame();
        if (cancelled) return;
      }
      // Put the photo in its final place and size, and let it fly there from
      // where it was. It then ends without a transform, so exactly like the photo
      // in the hero that takes over.
      const from = box.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      box.style.position = "fixed";
      box.style.transformOrigin = "0 0";
      const followHero = () => {
        const { left, top, width } = target.getBoundingClientRect();
        box.style.left = `${left}px`;
        box.style.top = `${top}px`;
        box.style.width = `${width}px`;
        followFrame = requestAnimationFrame(followHero);
      };
      // Every frame, because the hero can still move, such as when the window is
      // resized during the flight.
      followHero();

      setPhase("moving");
      const move = box.animate(
        [
          {
            transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`,
          },
          { transform: "none" },
        ],
        { duration: 1100, easing: "cubic-bezier(0.76, 0, 0.24, 1)" },
      );
      const fade = bg.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 700,
        delay: 350,
        easing: "ease",
        fill: "forwards",
      });
      animations.push(move, fade);

      await move.finished.catch(() => {});
      if (cancelled) return;
      // Reveal the real image first, keep the overlay on top for two more
      // frames so there is never a gap (or a quality pop) between them.
      setPhase("done");
      unlockScroll();
      await nextFrame();
      await nextFrame();
      if (cancelled) return;
      cancelAnimationFrame(followFrame);
      setShowOverlay(false);
    };

    run();
    return () => {
      cancelled = true;
      cancelReveal();
      cancelAnimationFrame(followFrame);
      animations.forEach((animation) => animation.cancel());
      unlockScroll();
    };
  }, [skipIntro]);

  return (
    <div ref={wrapRef} data-intro={phase}>
      <noscript>
        <style>{`.intro-overlay{display:none}[data-intro] .hero-reveal,[data-intro] .hero-fade,[data-intro] .word-reveal-inner{opacity:1!important;transform:none!important}[data-intro] [data-hero-image]{visibility:visible!important}`}</style>
      </noscript>
      {children}
      {showOverlay && (
        <div
          aria-hidden
          className="intro-overlay pointer-events-none fixed inset-0 z-[200]"
        >
          <div ref={bgRef} className="absolute inset-0 bg-white" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              ref={boxRef}
              className="relative w-[min(56vw,18rem)] overflow-hidden lg:w-80"
            >
              <Image
                {...heroImage}
                alt=""
                preload
                className={`${heroImageCrop} opacity-0`}
              />
              <canvas ref={canvasRef} className="absolute inset-0 size-full" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
