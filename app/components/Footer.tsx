import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer
      className="flex flex-col gap-6 py-8 container mx-auto px-4 md:px-0"
      style={{ viewTransitionName: "site-footer" }}
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
        <div className="flex flex-row items-center justify-between">
          <p className="text-base md:text-lg font-dm-sans">
            &copy; {new Date().getFullYear()} Jonah Kalkman
          </p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  );
}
