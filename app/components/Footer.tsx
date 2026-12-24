import Link from "next/link";
import { SOCIALS } from "../lib/contact";

export default function Footer() {
  return (
    <footer
      className="container mx-auto flex items-center justify-between px-4 py-5 text-base md:px-10"
      style={{ viewTransitionName: "site-footer" }}
    >
      <p>&copy; {new Date().getFullYear()} Jonah Kalkman</p>
      <div className="flex items-center gap-6">
        {SOCIALS.map((social) => (
          <Link
            key={social.href}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 hover:text-foreground"
          >
            {social.label}
          </Link>
        ))}
      </div>
    </footer>
  );
}
