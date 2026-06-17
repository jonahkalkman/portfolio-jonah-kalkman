import {
  Briefcase,
  Code,
  Palette,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

const services: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Web Development",
    description:
      "Fast, accessible websites and web apps built with React, Next.js, and TypeScript. From marketing sites to custom platforms.",
    icon: Code,
  },
  {
    title: "Mobile Apps",
    description:
      "Native iOS and Android applications with React Native, sharing one codebase without compromising on performance or polish.",
    icon: Smartphone,
  },
  {
    title: "Web Design",
    description:
      "Translating brand identity and design into responsive, pixel-perfect interfaces that feel as good as they look.",
    icon: Palette,
  },
  {
    title: "Digital Products",
    description:
      "End-to-end delivery for brands and agencies. Bridging the gap between creative vision and working product.",
    icon: Briefcase,
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="flex flex-col gap-10 py-10 md:py-20"
    >
      <div className="flex flex-col items-start gap-2">
        <h2 className="text-4xl font-dm-sans font-bold">Services</h2>
        <p className="text-base md:text-lg font-dm-sans">
          Creative development for web and mobile applications.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10 gap-5">
        {services.map((service) => {
          return (
            <div
              key={service.title}
              className="flex flex-col md:gap-3 border border-foreground/10 p-4 rounded-md"
            >
              <h3 className="text-base md:text-xl font-dm-sans font-bold">
                {service.title}
              </h3>
              <p className="text-base md:text-lg font-dm-sans">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
