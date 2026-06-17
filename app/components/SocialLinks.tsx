import Link from "next/link";

export default function SocialLinks() {
  return (
    <div className="flex flex-row items-center gap-4">
      <Link
        target="_blank"
        rel="noopener noreferrer"
        href="https://github.com/jonahkalkman"
        className="text-foreground text-base md:text-lg font-dm-sans hover:opacity-50 transition-opacity duration-300 underline"
      >
        GitHub
      </Link>
      <Link
        target="_blank"
        rel="noopener noreferrer"
        href="https://linkedin.com/in/jonahkalkman"
        className="text-foreground text-base md:text-lg font-dm-sans hover:opacity-50 transition-opacity duration-300 underline"
      >
        LinkedIn
      </Link>
    </div>
  );
}
