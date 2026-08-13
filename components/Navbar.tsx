import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { LogoIcon } from "./LogoIcon";

const NAV = [
  { label: "Product", href: "/product" },
  { label: "Solutions", href: "/solutions" },
  { label: "Resources", href: "/resources" },
  { label: "Company", href: "/company" },
  { label: "Pricing", href: "/pricing" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ground/70 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-page items-center gap-8 px-6 py-5 md:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-field focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <LogoIcon className="size-8 text-ink" />
          <span className="font-serif text-2xl text-ink">Northveil</span>
        </Link>

        <nav aria-label="Main" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-9">
            {NAV.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="rounded-sm text-sm text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-5 lg:ml-0">
          <Link
            href="/login"
            className="hidden rounded-sm text-sm text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:block"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 rounded-full bg-ink-surface px-5 py-2.5 text-sm text-on-dark transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Get started
            <ArrowRightIcon className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </header>
  );
}
