"use client";

import { useEffect, useRef, useState } from "react";
import { oncePerFrame } from "./oncePerFrame";

/** Progress (0–1) of scrolling through a tall element whose child is sticky. */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const scrollable = height - window.innerHeight;
      const passed = scrollable > 0 ? -top / scrollable : 0;
      setProgress(Math.min(1, Math.max(0, passed)));
    };
    const { request, cancel } = oncePerFrame(update);

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancel();
    };
  }, []);

  return { ref, progress };
}
