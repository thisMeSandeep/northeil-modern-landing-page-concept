import Link from "next/link";
import {
  ArrowRightIcon,
  InfinityIcon,
  LeafIcon,
  LockSimpleIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/ssr";

const PROPS = [
  {
    title: "Pay for impact,\nnot seats.",
    body: "Scale your team without paying more for unused seats.",
    Icon: UsersThreeIcon,
  },
  {
    title: "Your data,\nalways yours.",
    body: "We never sell your data. It's encrypted and stays completely private.",
    Icon: LockSimpleIcon,
  },
  {
    title: "Everything\nincluded.",
    body: "AI, automations, and integrations—no hidden add-ons.",
    Icon: InfinityIcon,
  },
  {
    title: "Built to grow\nwith you.",
    body: "From early-stage teams to global organizations, we've got you.",
    Icon: LeafIcon,
  },
];

export function ValueProps() {
  return (
    <div className="mx-auto mt-20 max-w-page px-6 md:px-10">
      <div className="rounded-card bg-surface/70 px-8 py-14 md:px-12 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,16rem)_1fr] lg:gap-16">
          <h3 className="font-serif text-4xl leading-tight text-ink">
            Fair pricing.
            <br />
            Real value.
            <br />
            <em className="text-accent">No surprises.</em>
          </h3>

          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PROPS.map(({ title, body, Icon }) => (
              <li key={title} className="lg:border-l lg:border-border lg:pl-6">
                <Icon className="size-6 text-ink" aria-hidden />
                <h4 className="mt-5 font-serif text-xl whitespace-pre-line text-ink">
                  {title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-subtle">
                  {body}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-subtle">
            Not sure which plan is right for you?
          </p>
          <Link
            href="/contact"
            className="mt-3 inline-flex items-center gap-2.5 rounded-sm font-serif text-2xl text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Talk to our team
            <ArrowRightIcon className="size-5" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
