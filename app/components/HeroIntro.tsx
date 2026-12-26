"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { heroImage, heroImageCrop } from "../lib/heroImage";
import { buildUpPhoto, flyIntoPlace } from "../lib/introAnimations";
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

const twoFrames = () =>
  new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });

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
  const backgroundRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (skipIntro) return;

    let cancelled = false;
    const cancelSteps: (() => void)[] = [];

    const unlockScroll = () => {
      document.body.style.overflow = "";
      window.history.scrollRestoration = "auto";
    };

    /** Returns early when there is nothing (more) to play. */
    const play = async () => {
      if (opensAtSection()) return;

      // After a reload the browser returns to the old scroll position. The hero,
      // and so the place the photo flies to, would then be out of view.
      window.history.scrollRestoration = "manual";
      jumpToTop();

      const box = boxRef.current;
      const background = backgroundRef.current;
      const canvas = canvasRef.current;
      const img = box?.querySelector("img");
      const target = wrapRef.current?.querySelector("[data-hero-image]");
      if (!box || !background || !canvas || !img || !target) return;
      if (prefersReducedMotion()) return;

      document.body.style.overflow = "hidden";

      // Hold the load screen until the image is ready.
      await img.decode().catch(() => {});
      if (cancelled) return;

      const buildUp = buildUpPhoto(img, canvas);
      cancelSteps.push(buildUp.cancel);
      await buildUp.finished;
      if (cancelled) return;

      // The browser can still have scrolled in the meantime.
      if (window.scrollY > 0) {
        jumpToTop();
        // Give the parallax of the hero photo time to follow.
        await twoFrames();
        if (cancelled) return;
      }

      setPhase("moving");
      const flight = flyIntoPlace(box, background, target);
      cancelSteps.push(flight.cancel);
      await flight.finished;
      if (cancelled) return;

      // Reveal the real image first and keep the overlay on top a little longer,
      // so there is never a gap (or a quality pop) between them.
      setPhase("done");
      unlockScroll();
      await twoFrames();
    };

    // Also when something fails: the page should never stay hidden.
    play().finally(() => {
      if (cancelled) return;
      setPhase("done");
      setShowOverlay(false);
      unlockScroll();
    });

    return () => {
      cancelled = true;
      cancelSteps.forEach((cancel) => cancel());
      unlockScroll();
    };
  }, [skipIntro]);

  return (
    <div ref={wrapRef} data-intro={phase}>
      {children}
      {showOverlay && (
        <div
          aria-hidden
          className="intro-overlay pointer-events-none fixed inset-0 z-[200]"
        >
          <div ref={backgroundRef} className="absolute inset-0 bg-white" />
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
