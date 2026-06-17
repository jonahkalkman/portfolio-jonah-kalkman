"use client";

import dynamic from "next/dynamic";

const ColorModeSwitch = dynamic(() => import("./ColorModeSwitch"), {
  ssr: false,
  loading: () => (
    <button
      type="button"
      aria-label="Toggle color mode"
      className="text-foreground"
    >
      <span className="block size-6" />
    </button>
  ),
});

export default function ColorModeSwitchLoader() {
  return <ColorModeSwitch />;
}
