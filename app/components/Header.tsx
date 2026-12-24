import Image from "next/image";
import Link from "next/link";
import Button from "./Button";
import HeaderBar from "./HeaderBar";
import HeaderNav from "./HeaderNav";
import MobileMenu from "./MobileMenu";
import { EMAIL } from "../lib/contact";

export default function Header() {
  return (
    <HeaderBar>
      <div className="hero-fade container mx-auto flex items-center justify-between px-4 py-5 md:px-10">
        <div className="flex flex-1 items-center">
          <Link href="/" className="group/logo relative">
            <span className="block text-xl leading-6 font-medium tracking-tight transition-transform duration-500 group-hover/logo:translate-x-10 group-focus-visible/logo:translate-x-10 motion-reduce:transition-none">
              Jonah Kalkman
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
        <HeaderNav />
        {/* The negative margin keeps the button from making the header taller. */}
        <div className="-my-3 flex flex-1 items-center justify-end max-md:hidden">
          <Button href={`mailto:${EMAIL}`} className="whitespace-nowrap">
            Plan een gesprek
          </Button>
        </div>
        <MobileMenu />
      </div>
    </HeaderBar>
  );
}
