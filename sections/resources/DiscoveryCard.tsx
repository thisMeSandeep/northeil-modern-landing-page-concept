import { ArrowUpIcon, SparkleIcon } from "@phosphor-icons/react/ssr";

export function DiscoveryCard() {
  return (
    <div className="mt-14 max-w-sm">
      <div className="rounded-card border border-border bg-surface/70 p-6">
        <SparkleIcon className="size-5 text-ink" aria-hidden />
        <h3 className="mt-4 text-sm font-medium text-ink">
          AI-Powered discovery
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-subtle">
          Northveil AI understands your goals and connects you with the right
          resources instantly.
        </p>

        <form className="mt-5 flex items-center gap-2 rounded-full border border-border bg-ground py-1.5 pr-1.5 pl-4">
          <label htmlFor="resource-prompt" className="sr-only">
            What are you working on?
          </label>
          <input
            id="resource-prompt"
            name="prompt"
            type="text"
            placeholder="What are you working on?"
            className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-faint focus:outline-none"
          />
          <button
            type="submit"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-surface text-on-dark transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <ArrowUpIcon className="size-4" aria-hidden />
            <span className="sr-only">Search resources</span>
          </button>
        </form>
      </div>

      <p className="mt-4 pl-1 text-xs text-faint">
        Try asking: &ldquo;How do I improve team alignment?&rdquo;
      </p>
    </div>
  );
}
