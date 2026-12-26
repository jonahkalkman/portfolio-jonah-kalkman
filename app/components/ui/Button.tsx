import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * Link in the shape of a button. Shows its label twice: on hover the first
 * rolls out while the copy rolls in.
 */
export default function Button({
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`group/btn inline-block w-fit rounded-full border border-black bg-black px-5 py-2.5 text-base text-white transition-[background-color,color,border-color] duration-500 hover:bg-transparent hover:text-black ${className}`}
      {...props}
    >
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 group-hover/btn:-translate-y-full group-focus-visible/btn:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0"
        >
          {children}
        </span>
      </span>
    </Link>
  );
}
