import {
  ArrowUpRightIcon,
  SparkleIcon,
  StackSimpleIcon,
  GraphIcon,
} from "@phosphor-icons/react/ssr";

const CAPABILITIES = [
  {
    title: "Understand",
    body: "AI makes sense of your work, goals, and context.",
    Icon: SparkleIcon,
  },
  {
    title: "Plan",
    body: "It suggests the right next steps and builds smarter plans.",
    Icon: StackSimpleIcon,
  },
  {
    title: "Align",
    body: "It keeps everyone on the same page automatically.",
    Icon: GraphIcon,
  },
  {
    title: "Advance",
    body: "It removes blockers and helps your team move forward.",
    Icon: ArrowUpRightIcon,
  },
];

export function AiCapabilities() {
  return (
    <div className="rounded-card bg-linear-to-b from-surface/90 via-surface/55 to-transparent px-8 pt-14 pb-32 md:px-12 lg:px-16">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-16">
        <div>
          <p className="text-xs tracking-[0.18em] text-faint uppercase">
            AI at every step
          </p>
          <h3 className="mt-5 font-serif text-4xl text-ink">
            AI that thinks like your best{" "}
            <em className="text-accent">teammate</em>.
          </h3>
        </div>

        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {CAPABILITIES.map(({ title, body, Icon }) => (
            <li key={title} className="lg:border-l lg:border-border lg:pl-6">
              <Icon className="size-6 text-ink" aria-hidden />
              <h4 className="mt-5 font-serif text-xl text-ink">{title}</h4>
              <p className="mt-2.5 text-sm text-subtle">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
