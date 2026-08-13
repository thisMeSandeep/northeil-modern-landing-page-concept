import { ShieldCheckIcon, SparkleIcon } from "@phosphor-icons/react/ssr";
import { PlanGrid } from "./PlanGrid";
import { RippleOrbit } from "./RippleOrbit";
import { ValueProps } from "./ValueProps";

const ASSURANCES = [
  {
    title: "AI included in every plan",
    body: "Built-in intelligence to help you plan, prioritize, and move forward.",
    Icon: SparkleIcon,
  },
  {
    title: "Enterprise-grade security",
    body: "Your data is private, protected, and never used to train AI.",
    Icon: ShieldCheckIcon,
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative overflow-hidden pt-section lg:pt-section-lg"
    >
      <div className="mx-auto grid max-w-page items-center gap-10 px-6 md:px-10 lg:grid-cols-[minmax(0,25rem)_1fr]">
        <div>
          <p className="text-xs tracking-[0.18em] text-faint uppercase">
            Pricing
          </p>
          <h2
            id="pricing-heading"
            className="mt-6 font-serif text-section text-ink"
          >
            Simple pricing, <em className="text-accent">powerful results</em>.
          </h2>
          <p className="mt-8 max-w-sm text-lead text-muted">
            Choose the plan that fits your team today. Upgrade or downgrade
            anytime.
          </p>

          <ul className="mt-12 space-y-8">
            {ASSURANCES.map(({ title, body, Icon }) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-surface/60">
                  <Icon className="size-4.5 text-ink" aria-hidden />
                </span>
                <div>
                  <h3 className="text-sm font-medium text-ink">{title}</h3>
                  <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-subtle">
                    {body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <RippleOrbit />
      </div>

      <div className="mt-4">
        <PlanGrid />
      </div>

      <ValueProps />
    </section>
  );
}
