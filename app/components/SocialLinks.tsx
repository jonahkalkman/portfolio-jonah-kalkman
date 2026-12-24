import Link from "next/link";
import { SOCIALS } from "../lib/contact";

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-x-3">
      {SOCIALS.map((social) => (
        <li key={social.href}>
          <Link
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-1 underline-offset-4 hover:text-accent"
          >
            {social.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
