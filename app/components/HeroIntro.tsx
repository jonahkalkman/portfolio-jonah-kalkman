"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { playRasterReveal } from "../lib/rasterReveal";

type Phase = "pending" | "moving" | "done";

const noSubscription = () => () => {};

/**
 * Wraps the page. Shows a white load screen on which the hero image builds up
 * from coarse blocks (WebGL), then flies that image into its place in the hero and reveals the rest.
 * Only plays when the site is opened on this page, not when navigating to it
 * from another page.
 * Styling of the hidden/visible states lives in globals.css (`data-intro`).
 */
export default function HeroIntro({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  // False on the server and while hydrating (a fresh page load), true when
  // first rendered in the browser (a navigation within the site).
  const inBrowser = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
  // Keeps the value of the first render.
  const [skipIntro] = useState(inBrowser);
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

    const run = async () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setPhase("done");
        setShowOverlay(false);
        return;
      }

      window.scrollTo(0, 0);
      document.body.style.overflow = "hidden";

      const box = boxRef.current;
      const bg = bgRef.current;
      const img = box?.querySelector("img");
      if (!box || !bg || !img) return;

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
      if (!target) {
        setPhase("done");
        setShowOverlay(false);
        return;
      }
      const t = target.getBoundingClientRect();
      const s = box.getBoundingClientRect();
      const dx = t.left + t.width / 2 - (s.left + s.width / 2);
      const dy = t.top + t.height / 2 - (s.top + s.height / 2);
      const scale = t.width / s.width;

      setPhase("moving");
      const move = box.animate(
        [
          { transform: "none" },
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
        ],
        {
          duration: 1100,
          easing: "cubic-bezier(0.76, 0, 0.24, 1)",
          fill: "forwards",
        },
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
      document.body.style.overflow = "";
      await new Promise<void>((r) =>
        requestAnimationFrame(() => requestAnimationFrame(() => r())),
      );
      if (cancelled) return;
      setShowOverlay(false);
    };

    run();
    return () => {
      cancelled = true;
      cancelReveal();
      animations.forEach((a) => a.cancel());
      document.body.style.overflow = "";
    };
  }, [skipIntro]);

  return (
    <div ref={wrapRef} data-intro={phase} className={className}>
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
                src="/images/hero-desk.webp"
                alt=""
                width={1633}
                height={963}
                sizes="(min-width: 1024px) 75vw, 225vw"
                priority
                className="aspect-square h-auto md:aspect-3/4 lg:aspect-square w-full object-cover object-[58%_50%] opacity-0"
              />
              <canvas
                ref={canvasRef}
                className="absolute inset-0 size-full"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
