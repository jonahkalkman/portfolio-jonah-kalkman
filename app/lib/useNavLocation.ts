"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** The current path and hash, to mark the active link in a menu. */
export function useNavLocation() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    let active = true;
    const updateHash = () => {
      if (active) setHash(window.location.hash);
    };
    // Next changes the address while React is committing, when updating state
    // isn't allowed yet.
    const updateHashSoon = () => queueMicrotask(updateHash);

    updateHash();
    window.addEventListener("hashchange", updateHash);
    // Links to a hash on the same page don't fire `hashchange`, because Next
    // handles them. TypeScript doesn't know the Navigation API yet, and older
    // browsers don't have it.
    const { navigation } = window as { navigation?: EventTarget };
    navigation?.addEventListener("currententrychange", updateHashSoon);

    return () => {
      active = false;
      window.removeEventListener("hashchange", updateHash);
      navigation?.removeEventListener("currententrychange", updateHashSoon);
    };
  }, [pathname]);

  return { pathname, hash };
}
