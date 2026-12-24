const usps = [
  {
    title: "Snel en toegankelijk",
    description:
      "Performante interfaces die goed scoren op snelheid en voor iedereen bruikbaar zijn.",
  },
  {
    title: "Design en code in één hand",
    description:
      "Ik denk mee over ontwerp én bouw het zelf, zonder overdrachtsverlies tussen die twee.",
  },
  {
    title: "Web en native apps",
    description:
      "Van Next.js-websites tot React Native-apps, vanuit één vertrouwde techstack.",
  },
  {
    title: "Direct contact",
    description:
      "Korte lijnen en duidelijke communicatie met de persoon die het bouwt.",
  },
];

export default function UspSection() {
  return (
    <dl className="grid grid-cols-1 gap-x-4 gap-y-8 pb-16 sm:grid-cols-2 lg:grid-cols-4 lg:pb-32">
      {usps.map((usp) => (
        <div
          key={usp.title}
          className="flex flex-col gap-2 border-t border-foreground/15 pt-4"
        >
          <dt className="text-base font-medium">{usp.title}</dt>
          <dd className="max-w-[36ch] text-base text-pretty text-foreground/60 md:text-sm">
            {usp.description}
          </dd>
        </div>
      ))}
    </dl>
  );
}
