import Image from "next/image";
import { FlowDiagram } from "./FlowDiagram";
import { AiCapabilities } from "./AiCapabilities";

const STEPS = [
  {
    n: "01",
    title: "Scattered",
    body: "Work lives in too many places. Context is lost, and clarity is hard to find.",
  },
  {
    n: "02",
    title: "Northveil AI",
    body: "Our AI brings everything together, understands what matters, and creates a plan.",
  },
  {
    n: "03",
    title: "Clarity for everyone",
    body: "Priorities are clear. Teams are aligned. Everyone knows what to do next.",
  },
  {
    n: "04",
    title: "Momentum",
    body: "Work moves forward with focus. Goals turn into real results.",
  },
];

export function ProductSection() {
  return (
    <section
      id="product"
      aria-labelledby="product-heading"
      className="relative overflow-hidden pt-section lg:pt-section-lg"
    >
      <div className="mx-auto max-w-page px-6 md:px-10">
        <p className="text-xs tracking-[0.18em] text-faint uppercase">
          Product
        </p>
        <h2
          id="product-heading"
          className="mt-6 max-w-2xl font-serif text-display text-ink"
        >
          From scattered to <em className="text-accent">momentum</em>.
        </h2>
        <p className="mt-8 max-w-md text-lead text-muted">
          Northveil is the AI workspace that helps teams plan smarter, move
          faster, and achieve what matters.
        </p>
      </div>

      <FlowDiagram />

      <div className="mx-auto max-w-page px-6 md:px-10">
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map(({ n, title, body }) => (
            <li key={n} className="lg:border-l lg:border-border lg:pl-6">
              <span className="text-xs text-faint">{n}</span>
              <h3 className="mt-3 font-serif text-2xl text-ink">{title}</h3>
              <p className="mt-3 max-w-56 text-sm text-subtle">{body}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Backdrop starts behind the card, so the mist reads through its lower half */}
      <div className="relative mt-24">
        <div className="absolute inset-x-0 bottom-0 h-[82%]">
          <Image
            src="/images/mountain-2.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-ground to-transparent" />
        </div>

        <div className="relative mx-auto max-w-page px-6 pb-[clamp(7rem,16vw,13rem)] md:px-10">
          <AiCapabilities />
        </div>
      </div>
    </section>
  );
}
