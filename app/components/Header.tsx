import Link from "next/link";
import HeaderNav from "./HeaderNav";
import MobileMenu from "./MobileMenu";
import { linkHoverLine } from "../lib/linkStyles";

export default function Header() {
  return (
    <header
      className="sticky top-0 z-50 ml-[calc(50%-50vw)] w-screen bg-background"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="container mx-auto flex items-center justify-between px-4 py-5 md:px-0 md:py-8">
        <Link href="/">
          <h1 className={`text-base md:text-xl font-dm-sans ${linkHoverLine}`}>
            Jonah Kalkman
          </h1>
        </Link>
        <HeaderNav />
        <MobileMenu />
      </div>
    </header>
  );
}
