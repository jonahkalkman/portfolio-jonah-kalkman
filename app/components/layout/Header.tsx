import Image from "next/image";
import Link from "next/link";
import ContactButton from "../ui/ContactButton";
import HeaderBar from "./HeaderBar";
import HeaderNav from "./HeaderNav";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";
import { localePath, type Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

export default function Header({ locale }: { locale: Locale }) {
  const { menu, site } = getDictionary(locale);

  return (
    <HeaderBar>
      <div className="hero-fade container mx-auto flex items-center justify-between gap-6 px-4 py-5 md:px-10">
        <div className="flex flex-1 items-center">
          <Link href={localePath(locale, "/")} className="group/logo relative">
            <span className="block text-xl leading-6 font-medium tracking-tight transition-transform duration-500 group-hover/logo:translate-x-10 group-focus-visible/logo:translate-x-10 motion-reduce:transition-none">
              {site.name}
            </span>
            {/* Absolute, so the photo never changes the header layout. The name
                slides over to make room for it. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-0 size-8 -translate-x-2 -translate-y-1/2 scale-75 overflow-hidden rounded-full opacity-0 transition duration-500 group-hover/logo:translate-x-0 group-hover/logo:scale-100 group-hover/logo:opacity-100 group-focus-visible/logo:translate-x-0 group-focus-visible/logo:scale-100 group-focus-visible/logo:opacity-100 motion-reduce:transition-none"
            >
              <Image
                src="/images/portrait.webp"
                alt=""
                width={1633}
                height={2061}
                sizes="4rem"
                className="size-full object-cover object-top"
              />
            </span>
          </Link>
        </div>
        <HeaderNav locale={locale} labels={menu.links} />
        {/* The negative margin keeps the button from making the header taller. */}
        <div className="-my-3 flex flex-1 items-center justify-end gap-6 max-md:hidden">
          <LanguageSwitcher t={menu} />
          <ContactButton label={menu.contact} />
        </div>
        <MobileMenu locale={locale} name={site.name} t={menu} />
      </div>
    </HeaderBar>
  );
}
