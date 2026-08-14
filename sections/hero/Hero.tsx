import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  PlayCircleIcon,
  StarIcon,
} from "@phosphor-icons/react/ssr";
import { HeroMedia } from "./HeroMedia";
import { LogoBar } from "./LogoBar";

const AVATARS = ["avatar1", "avatar2", "avatar3", "avatar4"];

const LINES = ["Clarity today.", "Momentum", "tomorrow."];

export function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden">
      {/* Bleeds past the container to the viewport edge, so it can't live in the grid */}
      <HeroMedia>
        <Image
          src="/images/hero.webp"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover object-left"
        />
      </HeroMedia>

      <div className="relative flex flex-1 items-center">
        <div className="mx-auto w-full max-w-page px-6 pt-28 pb-16 md:px-10">
          <div className="max-w-xl">
            {/* CSS, not motion: the heading must not wait on hydration to paint */}
            <h1 className="font-serif text-display text-ink">
              {LINES.map((line, i) => (
                <span
                  key={line}
                  className="block overflow-hidden pb-[0.08em] not-last:-mb-[0.08em]"
                >
                  <span
                    className="block animate-rise"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    {i === 1 ? <em className="text-accent">{line}</em> : line}
                  </span>
                </span>
              ))}
            </h1>

            <p
              className="mt-8 max-w-md animate-lift text-lead text-muted"
              style={{ animationDelay: "260ms" }}
            >
              Northveil helps teams plan smarter, move faster, and build what
              truly matters.
            </p>

            <div
              className="mt-10 flex animate-lift flex-wrap items-center gap-4"
              style={{ animationDelay: "360ms" }}
            >
              <Link
                href="/signup"
                className="inline-flex items-center gap-2.5 rounded-full bg-accent-surface px-7 py-3.5 text-sm text-on-dark transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Start for free
                <ArrowRightIcon className="size-4" aria-hidden />
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2.5 rounded-full border border-border bg-ground/60 px-7 py-3.5 text-sm text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                See how it works
                <PlayCircleIcon className="size-5 text-muted" aria-hidden />
              </Link>
            </div>

            <div
              className="mt-14 flex animate-lift items-center gap-4"
              style={{ animationDelay: "460ms" }}
            >
              <div className="flex -space-x-2.5">
                {AVATARS.map((name) => (
                  <Image
                    key={name}
                    src={`/avatar/${name}.avif`}
                    alt=""
                    width={72}
                    height={72}
                    loading="eager"
                    className="size-9 rounded-full object-cover ring-2 ring-ground"
                  />
                ))}
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <span className="flex gap-0.5" aria-hidden>
                    {Array.from({ length: 5 }, (_, i) => (
                      <StarIcon
                        key={i}
                        weight="fill"
                        className="size-4 animate-lift text-star"
                        style={{ animationDelay: `${560 + i * 60}ms` }}
                      />
                    ))}
                  </span>
                  <span className="text-sm font-medium text-ink">4.9/5</span>
                </p>
                <p className="mt-1 text-xs text-subtle">
                  Trusted by 10,000+ teams worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <LogoBar />
    </section>
  );
}
