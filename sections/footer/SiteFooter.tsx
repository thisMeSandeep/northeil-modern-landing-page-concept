import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CompassRoseIcon,
  LeafIcon,
} from "@phosphor-icons/react/ssr";
import { LogoIcon } from "@/components/LogoIcon";
import { FooterNav } from "./FooterNav";
import { NewsletterForm } from "./NewsletterForm";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden pt-section lg:pt-section-lg">
      <div className="mx-auto grid max-w-page items-center gap-12 px-6 md:px-10 lg:grid-cols-[minmax(0,32rem)_1fr]">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-field focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <LogoIcon className="size-8 text-ink" />
            <span className="font-serif text-2xl text-ink">Northveil</span>
          </Link>

          <h2 className="mt-12 font-serif text-section text-ink">
            Clarity is the beginning.
            <br />
            <em className="text-accent">Momentum</em> is the result.
          </h2>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
            Northveil is the AI workspace that helps teams plan smarter, move
            faster, and achieve what matters.
          </p>

          <NewsletterForm />
        </div>

        <div className="relative aspect-3/2 w-full">
          <Image
            src="/images/footer-orb.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-contain"
          />
        </div>
      </div>

      <div className="mx-auto max-w-page px-6 md:px-10">
        <hr className="mt-20 border-border" />
        <div className="py-16">
          <FooterNav />
        </div>
        <hr className="border-border" />

        <div className="flex flex-col items-center gap-6 py-10 text-center lg:flex-row lg:justify-between lg:text-left">
          <p className="flex items-center gap-3 text-sm text-muted">
            <CompassRoseIcon className="size-6 text-faint" aria-hidden />
            <span>
              Built for teams.{" "}
              <em className="font-serif text-ink">Designed for progress.</em>
            </span>
          </p>

          <p className="text-sm text-subtle">
            &copy; 2026 Northveil Inc. All rights reserved.
          </p>

          <div className="flex items-center gap-5 text-sm">
            <span className="flex items-center gap-2 text-muted">
              <LeafIcon className="size-4 text-faint" aria-hidden />
              1% for the planet
            </span>
            <span className="text-border" aria-hidden>
              |
            </span>
            <Link
              href="/status"
              className="inline-flex items-center gap-2 rounded-sm text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              System Status
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
