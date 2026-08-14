import Image from "next/image";

const LOGOS = [
  { name: "Loom", src: "/logos/loom.svg", width: 256, height: 256 },
  { name: "Linear", src: "/logos/linear.svg", width: 200, height: 200 },
  { name: "Notion", src: "/logos/notion.svg", width: 256, height: 268 },
  { name: "Figma", src: "/logos/figma.svg", width: 54, height: 80 },
  { name: "Slack", src: "/logos/slack.svg", width: 2448, height: 2452 },
];

export function LogoBar() {
  return (
    <section
      aria-label="Trusted by"
      className="relative border-t border-border bg-surface/60"
    >
      <ul className="mx-auto flex max-w-page flex-wrap items-center justify-center gap-y-8 px-6 py-8 md:px-10 lg:flex-nowrap lg:justify-between">
        {LOGOS.map((logo) => (
          <li
            key={logo.name}
            className="flex flex-1 items-center justify-center gap-2.5 lg:border-l lg:border-border lg:first:border-l-0"
          >
            <Image
              src={logo.src}
              alt=""
              width={logo.width}
              height={logo.height}
              unoptimized
              loading="eager"
              className="h-5 w-auto opacity-55 grayscale"
            />
            <span className="text-lg tracking-tight text-faint">
              {logo.name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
