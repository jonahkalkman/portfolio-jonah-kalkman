import Link from "next/link";
import { SOCIALS } from "../../lib/contact";

/** Links to GitHub and LinkedIn. Underlined, unless styled differently. */
export default function SocialLinks({
  className = "flex flex-wrap gap-x-3",
  linkClassName = "underline decoration-1 underline-offset-4 hover:text-accent",
}: {
  className?: string;
  linkClassName?: string;
}) {
  return (
    <ul className={className}>
      {SOCIALS.map((social) => (
        <li key={social.href}>
          <Link
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            {social.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
