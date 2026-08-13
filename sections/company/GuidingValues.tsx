import {
  MountainsIcon,
  ShieldCheckIcon,
  SparkleIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/ssr";

const VALUES = [
  {
    title: "Clarity first",
    body: "We believe clarity is the foundation of every great decision and every meaningful day.",
    Icon: ShieldCheckIcon,
  },
  {
    title: "People over process",
    body: "Tools should adapt to people, not the other way around. We design for how teams actually work.",
    Icon: UsersThreeIcon,
  },
  {
    title: "AI with purpose",
    body: "We use AI to remove friction, surface insight, and amplify human potential—not replace it.",
    Icon: SparkleIcon,
  },
  {
    title: "Built to last",
    body: "We build with care, think long-term, and earn trust by showing up every day.",
    Icon: MountainsIcon,
  },
];

export function GuidingValues() {
  return (
    <div className="mx-auto max-w-page px-6 md:px-10">
      <h3 className="text-center font-serif text-3xl text-ink">
        What guides us
      </h3>

      <div className="relative mt-8 h-px w-full bg-border">
        <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-star/70 shadow-[0_0_10px_2px_rgba(245,179,58,0.35)]" />
      </div>

      <ul className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        {VALUES.map(({ title, body, Icon }) => (
          <li key={title}>
            <span className="grid size-11 place-items-center rounded-full border border-border bg-surface/60">
              <Icon className="size-5 text-ink" aria-hidden />
            </span>
            <h4 className="mt-5 font-serif text-xl text-ink">{title}</h4>
            <p className="mt-3 max-w-56 text-sm leading-relaxed text-subtle">
              {body}
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-24 text-center font-serif text-2xl text-ink md:text-3xl">
        The future of work isn&rsquo;t about doing more.
        <br />
        <em className="text-accent">
          It&rsquo;s about creating more that matters.
        </em>
      </p>
    </div>
  );
}
