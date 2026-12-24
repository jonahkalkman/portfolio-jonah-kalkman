import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowRightIcon } from "lucide-react";

/** Text link that fades on hover while its trailing arrow nudges forward. */
export default function ArrowLink({
  children,
  className = "",
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`group/arrow inline-flex w-fit items-center gap-1.5 font-medium transition-opacity duration-300 hover:opacity-50 ${className}`}
      {...props}
    >
      {children}
      <ArrowRightIcon
        aria-hidden="true"
        className="size-[max(1rem,0.8em)] shrink-0 transition-transform duration-300 group-hover/arrow:translate-x-1"
      />
    </Link>
  );
}
