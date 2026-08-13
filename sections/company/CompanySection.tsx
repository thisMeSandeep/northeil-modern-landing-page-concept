import Image from "next/image";
import { SparkleIcon } from "@phosphor-icons/react/ssr";
import { GuidingValues } from "./GuidingValues";
import { VisionOrbit } from "./VisionOrbit";

export function CompanySection() {
  return (
    <section
      id="company"
      aria-labelledby="company-heading"
      className="relative overflow-hidden pt-section lg:pt-section-lg"
    >
      <div className="mx-auto grid max-w-page items-center gap-10 px-6 md:px-10 lg:grid-cols-[minmax(0,24rem)_1fr]">
        <div>
          <p className="text-xs tracking-[0.18em] text-faint uppercase">
            Company
          </p>
          <h2
            id="company-heading"
            className="mt-6 font-serif text-section text-ink"
          >
            Our vision for the future <em className="text-accent">of work</em>.
          </h2>
          <p className="mt-8 max-w-sm text-lead text-muted">
            A world where teams spend less time coordinating and more time
            creating.
          </p>

          <div className="mt-14 max-w-xs rounded-card border border-border bg-surface/70 p-6">
            <SparkleIcon className="size-5 text-ink" aria-hidden />
            <h3 className="mt-4 text-sm font-medium text-ink">
              AI as a thinking partner
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-subtle">
              We build AI that understands context, surfaces clarity, and
              empowers human judgment.
            </p>
          </div>
        </div>

        <VisionOrbit />
      </div>

      {/* Photo runs behind the values, which is why they sit on a negative margin */}
      <div className="relative -mt-8 h-[clamp(18rem,34vw,30rem)] w-full">
        <Image
          src="/images/people-meeting.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ground to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-ground to-transparent" />
      </div>

      <div className="relative z-10 -mt-24">
        <GuidingValues />
      </div>
    </section>
  );
}
