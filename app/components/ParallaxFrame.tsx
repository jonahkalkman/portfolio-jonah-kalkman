"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * How far the content can move, as a fraction of the height. An image in a frame
 * sticks out this much above and below it.
 */
const OVERFLOW = 0.12;

/**
 * Frame whose content scrolls a little slower than the page. Expects an image
 * with `fill`; give the frame its size through `className`.
 *
 * With `whole` there is no frame and no zoom: the content itself lags behind.
 * It starts in its normal place, so use this at the top of a page, and leave
 * some space below it to move into. It stays still on phones, where text
 * follows right below it.
 */
export default function ParallaxFrame({
  children,
  className = "",
  whole = false,
}: {
  children: ReactNode;
  className?: string;
  whole?: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const content = contentRef.current;
    if (!frame || !content) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const { top, height } = frame.getBoundingClientRect();
      // From 0 when the frame enters at the bottom (or, for `whole`, when the
      // page is at the top) to 1 when it has left at the top.
      const progress = whole
        ? window.scrollY / (window.scrollY + top + height)
        : (window.innerHeight - top) / (window.innerHeight + height);
      const clamped = Math.min(1, Math.max(0, progress));
      const shift = (whole ? clamped : clamped * 2 - 1) * OVERFLOW * height;
      content.style.transform = `translate3d(0, ${shift}px, 0)`;
    };
    const requestUpdate = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // Only follow the scroll while the frame is on or near the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        // Fast scrolling can queue several entries; only the last is current.
        const visible = entries[entries.length - 1].isIntersecting;
        window.removeEventListener("scroll", requestUpdate);
        if (visible) {
          window.addEventListener("scroll", requestUpdate, { passive: true });
        }
        requestUpdate();
      },
      { rootMargin: "20% 0px" },
    );

    update();
    observer.observe(frame);
    window.addEventListener("resize", requestUpdate);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [whole]);

  if (whole) {
    return (
      <div ref={frameRef} className={className}>
        <div ref={contentRef} className="max-md:transform-none!">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div ref={frameRef} className={`relative overflow-hidden ${className}`}>
      <div
        ref={contentRef}
        className="absolute inset-x-0 will-change-transform"
        style={{ top: `${-OVERFLOW * 100}%`, bottom: `${-OVERFLOW * 100}%` }}
      >
        {children}
      </div>
    </div>
  );
}
