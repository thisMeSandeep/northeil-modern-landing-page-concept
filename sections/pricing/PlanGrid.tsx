"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@phosphor-icons/react/ssr";

const PLANS = [
  {
    name: "Free",
    tagline: "For individuals getting started",
    monthly: 0,
    yearly: 0,
    note: "Forever",
    cta: "Get started free",
    href: "/signup",
    features: [
      "Up to 3 projects",
      "AI assistance (limited)",
      "Templates library",
      "Basic integrations",
      "Community support",
    ],
  },
  {
    name: "Pro",
    tagline: "For growing teams",
    monthly: 15,
    yearly: 12,
    cta: "Start Pro trial",
    href: "/signup?plan=pro",
    popular: true,
    features: [
      "Unlimited projects",
      "AI assistance (full)",
      "Advanced templates",
      "Integrations & API",
      "Priority support",
      "Team analytics",
    ],
  },
  {
    name: "Business",
    tagline: "For advanced organizations",
    monthly: 30,
    yearly: 24,
    cta: "Start Business trial",
    href: "/signup?plan=business",
    features: [
      "Everything in Pro",
      "Advanced analytics",
      "Custom workflows",
      "SSO & SCIM",
      "Audit logs",
      "Dedicated support",
    ],
  },
  {
    name: "Enterprise",
    tagline: "For large-scale teams",
    custom: "Custom",
    note: "Tailored to your needs",
    cta: "Contact sales",
    href: "/contact",
    features: [
      "Everything in Business",
      "Custom AI models",
      "Advanced security",
      "Onboarding & training",
      "SLA & uptime guarantee",
      "Dedicated success manager",
    ],
  },
];

export function PlanGrid() {
  const [yearly, setYearly] = useState(true);

  return (
    <div className="mx-auto max-w-page px-6 md:px-10">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <span
          className={`text-sm ${yearly ? "text-subtle" : "text-ink"}`}
          aria-hidden
        >
          Billed monthly
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={yearly}
          onClick={() => setYearly((v) => !v)}
          className={`relative h-7 w-13 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${yearly ? "bg-accent-surface" : "bg-border"}`}
        >
          <span className="sr-only">Billed yearly</span>
          <span
            className={`absolute top-1 size-5 rounded-full bg-ground transition-[left] duration-200 ${yearly ? "left-7" : "left-1"}`}
          />
        </button>
        <span
          className={`text-sm ${yearly ? "text-ink" : "text-subtle"}`}
          aria-hidden
        >
          Billed yearly
        </span>
        <span className="rounded-full bg-surface px-3 py-1 text-xs text-subtle">
          Save 20%
        </span>
      </div>

      <ul className="mt-12 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan) => (
          <li
            key={plan.name}
            className={`overflow-hidden rounded-card border ${plan.popular ? "border-accent-surface" : "border-border"} bg-surface/70`}
          >
            {plan.popular && (
              <p className="bg-accent-surface py-2.5 text-center text-xs text-on-dark">
                Most popular
              </p>
            )}

            <div className="p-7">
              <h3 className="font-serif text-3xl text-ink">{plan.name}</h3>
              <p className="mt-1.5 text-sm text-subtle">{plan.tagline}</p>

              <p className="mt-8 flex items-baseline gap-1.5">
                {plan.custom ? (
                  <span className="font-serif text-5xl text-ink">
                    {plan.custom}
                  </span>
                ) : (
                  <>
                    <span className="font-serif text-2xl text-ink">$</span>
                    <span className="font-serif text-5xl text-ink">
                      {yearly ? plan.yearly : plan.monthly}
                    </span>
                    <span className="text-xs text-subtle">
                      {plan.note ?? "/user/month"}
                    </span>
                  </>
                )}
              </p>
              <p className="mt-2.5 h-4 text-xs text-faint">
                {plan.custom
                  ? plan.note
                  : plan.monthly
                    ? yearly
                      ? "Billed yearly"
                      : "Billed monthly"
                    : ""}
              </p>

              <ul className="mt-8 space-y-3.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckIcon
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      aria-hidden
                    />
                    <span className="text-sm text-muted">{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`mt-9 inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  plan.popular
                    ? "bg-accent-surface text-on-dark"
                    : "border border-border text-ink"
                }`}
              >
                {plan.cta}
                <ArrowRightIcon className="size-4" aria-hidden />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
