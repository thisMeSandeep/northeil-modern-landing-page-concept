import { ArrowRightIcon, LockSimpleIcon } from "@phosphor-icons/react/ssr";

export function NewsletterForm() {
  return (
    <div className="mt-10">
      <form className="flex max-w-md items-center gap-2 rounded-full border border-border bg-surface/60 py-1.5 pr-1.5 pl-5">
        <label htmlFor="newsletter-email" className="sr-only">
          Enter your work email
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Enter your work email"
          className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-faint focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink-surface px-5 py-3 text-sm text-on-dark transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Stay in the loop
          <ArrowRightIcon className="size-4" aria-hidden />
        </button>
      </form>

      <p className="mt-4 flex items-center gap-2 pl-1 text-xs text-subtle">
        <LockSimpleIcon className="size-4 text-faint" aria-hidden />
        No spam. Unsubscribe anytime.
      </p>
    </div>
  );
}
