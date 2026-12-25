import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary";

type ButtonOwnProps = {
  variant?: Variant;
};

type ButtonAsLinkProps = ButtonOwnProps & ComponentProps<typeof Link>;

type ButtonAsButtonProps = ButtonOwnProps &
  ComponentProps<"button"> & { href?: undefined };

export type ButtonProps = ButtonAsLinkProps | ButtonAsButtonProps;

const baseStyles =
  "group/btn inline-block w-fit hover:cursor-pointer text-base border rounded-full px-5 py-2.5 transition-[background-color,color,border-color] duration-500";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-black text-white hover:bg-transparent hover:text-black border-black",
  secondary:
    "bg-transparent text-black hover:bg-black hover:text-white border-foreground",
};

/** Shows the label twice: the first rolls out and the copy rolls in on hover. */
function RollingText({ children }: { children: ReactNode }) {
  return (
    <span className="relative block overflow-hidden">
      <span
        className="block transition-transform duration-500 group-hover/btn:-translate-y-full group-focus-visible/btn:-translate-y-full"
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

export default function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  const classes = [baseStyles, variantStyles[variant], className]
    .filter(Boolean)
    .join(" ");

  if (props.href !== undefined) {
    return (
      <Link className={classes} {...props}>
        <RollingText>{props.children}</RollingText>
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      <RollingText>{props.children}</RollingText>
    </button>
  );
}
