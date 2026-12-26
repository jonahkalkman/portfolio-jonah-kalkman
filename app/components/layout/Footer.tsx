import SocialLinks from "../ui/SocialLinks";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

export default function Footer({ locale }: { locale: Locale }) {
  return (
    <footer
      className="container mx-auto flex items-center justify-between px-4 py-5 text-base md:px-10"
      style={{ viewTransitionName: "site-footer" }}
    >
      <p>
        &copy; {new Date().getFullYear()} {getDictionary(locale).site.name}
      </p>
      <SocialLinks
        className="flex items-center gap-6"
        linkClassName="text-foreground/60 hover:text-foreground"
      />
    </footer>
  );
}
