import RevealOnScroll from "./RevealOnScroll";
import RevealText from "./RevealText";

const tools = [
  { name: "Frontend development", use: "Van design naar code" },
  { name: "React", use: "Webapplicaties" },
  { name: "Next.js", use: "Websites en platformen" },
  { name: "TypeScript", use: "Betrouwbare code" },
  { name: "React Native", use: "iOS- en Android-apps" },
  { name: "Flutter", use: "iOS- en Android-apps" },
  { name: "Vue", use: "Webapplicaties" },
  { name: "Node.js", use: "Backend en API’s" },
];

export default function ToolsSection() {
  return (
    <section className="border-t border-foreground/15 py-12 md:py-16 lg:py-24">
      <RevealOnScroll
        as="h2"
        className="text-2xl font-medium tracking-[-0.04em] md:text-4xl"
      >
        <RevealText stagger={50}>
          Skills <span className="text-foreground/60">en tools</span>
        </RevealText>
      </RevealOnScroll>
      <dl className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {tools.map((tool, i) => (
          <RevealOnScroll
            key={tool.name}
            fade
            delay={(i % 4) * 75}
            className="bg-foreground/4 px-4 py-3 lg:px-5 lg:py-4"
          >
            <dt className="text-base md:text-lg font-medium">{tool.name}</dt>
            <dd className="text-base text-foreground/60">{tool.use}</dd>
          </RevealOnScroll>
        ))}
      </dl>
    </section>
  );
}
