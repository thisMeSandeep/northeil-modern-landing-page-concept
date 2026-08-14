"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarCheckIcon,
  ChartLineIcon,
  CrosshairIcon,
  FileTextIcon,
  FlagIcon,
  MagicWandIcon,
  NoteIcon,
  SparkleIcon,
  TargetIcon,
  TrendUpIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/ssr";
import { Reveal } from "@/shared/Reveal";
import { useReveal } from "@/shared/useReveal";

const TOPICS = [
  { label: "All", Icon: SparkleIcon },
  { label: "AI & Automation", Icon: MagicWandIcon },
  { label: "Teamwork", Icon: UsersThreeIcon },
  { label: "Productivity", Icon: TrendUpIcon },
  { label: "Leadership", Icon: FlagIcon },
  { label: "Strategy", Icon: TargetIcon },
];

const RESOURCES = [
  {
    title: "How Top Teams\nPlan Their Week",
    topic: "Productivity",
    Icon: CalendarCheckIcon,
    top: 2,
    left: 33,
    stem: 80,
  },
  {
    title: "Automate Updates\nwith AI",
    topic: "AI & Automation",
    Icon: FlagIcon,
    top: 5,
    left: 64,
    stem: 120,
  },
  {
    title: "Meeting Notes\nTemplate",
    topic: "Teamwork",
    Icon: NoteIcon,
    top: 16,
    left: 3,
    stem: 96,
  },
  {
    title: "AI Prompt\nLibrary",
    topic: "AI & Automation",
    Icon: MagicWandIcon,
    top: 26,
    left: 21,
    stem: 64,
  },
  {
    title: "Building a Culture\nof Clarity",
    topic: "Leadership",
    Icon: UsersThreeIcon,
    top: 30,
    left: 42,
    stem: 56,
  },
  {
    title: "The Focus\nFramework",
    topic: "Productivity",
    Icon: CrosshairIcon,
    top: 34,
    left: 68,
    stem: 72,
  },
  {
    title: "Project Brief\nTemplate",
    topic: "Strategy",
    Icon: FileTextIcon,
    top: 56,
    left: 4,
    stem: 60,
  },
  {
    title: "OKR Planning\nTemplate",
    topic: "Strategy",
    Icon: ChartLineIcon,
    top: 58,
    left: 40,
    stem: 52,
  },
  {
    title: "Decision Log\nTemplate",
    topic: "Leadership",
    Icon: TargetIcon,
    top: 56,
    left: 80,
    stem: 60,
  },
];

// Pins rise as a wave sweeping across the terrain rather than in source order
const ORDER = new Map(
  [...RESOURCES]
    .sort((a, b) => a.left - b.left)
    .map((r, rank) => [r.title, rank * 70]),
);

export function TopicExplorer() {
  const [topic, setTopic] = useState("All");
  const { ref: terrainRef, shown: risen } = useReveal<HTMLDivElement>();

  return (
    <div className="mt-28">
      <div className="mx-auto max-w-page px-6 text-center md:px-10">
        <Reveal>
          <h3 className="font-serif text-3xl text-ink">
            Discover what matters
          </h3>
          <p className="mt-3 text-sm text-muted">
            Select a topic or let AI surface recommendations for you.
          </p>
        </Reveal>

        <div
          role="group"
          aria-label="Filter resources by topic"
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {TOPICS.map(({ label, Icon }) => {
            const active = topic === label;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={active}
                onClick={() => setTopic(label)}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active
                    ? "border-accent-surface bg-accent-surface text-on-dark"
                    : "border-border bg-surface/60 text-ink hover:bg-surface"
                }`}
              >
                <Icon className="size-4" aria-hidden />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={terrainRef}
        className="relative mt-12 h-[clamp(24rem,42vw,34rem)] w-full"
      >
        <Image
          src="/images/Pearl-Markers-on a-Dotted Terrain.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-ground to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-ground to-transparent" />

        <div className="absolute inset-0 hidden lg:block">
          {RESOURCES.map(({ title, topic: t, Icon, top, left, stem }) => {
            const dimmed = topic !== "All" && topic !== t;
            const shown = risen;
            const delay = `${ORDER.get(title)}ms`;
            return (
              <div
                key={title}
                className="group absolute transition-[opacity,transform] duration-700 ease-reveal"
                style={{
                  top: `${top}%`,
                  left: `${left}%`,
                  transitionDelay: delay,
                  opacity: shown ? (dimmed ? 0.25 : 1) : 0,
                  // Starts down where the stem's base will be, then climbs to its place
                  transform: shown ? "none" : `translateY(${stem}px)`,
                }}
              >
                <div className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-surface/90 px-3.5 py-2.5 shadow-sm backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
                  <Icon className="size-4 shrink-0 text-subtle" aria-hidden />
                  <span className="text-xs leading-tight whitespace-pre-line text-ink">
                    {title}
                  </span>
                </div>
                {/* Scaled from the top so the base stays planted while the card rises */}
                <div
                  className="ml-5 w-px origin-top bg-linear-to-b from-border to-transparent transition-transform duration-700 ease-reveal"
                  style={{
                    height: stem,
                    transitionDelay: delay,
                    transform: shown ? "scaleY(1)" : "scaleY(0)",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* -mt-8 tucks this into the terrain block above, which is positioned and would paint over it */}
      <div className="relative z-10 mx-auto -mt-8 flex max-w-page flex-col items-center px-6 md:px-10">
        <Link
          href="/resources"
          className="inline-flex items-center gap-2.5 rounded-full bg-accent-surface px-7 py-3.5 text-sm text-on-dark transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Browse all resources
          <ArrowRightIcon className="size-4" aria-hidden />
        </Link>
        <p className="mt-5 text-xs text-subtle">
          New resources added every week.
        </p>
      </div>

      <ul className="mx-auto mt-12 grid max-w-page gap-3 px-6 sm:grid-cols-2 md:px-10 lg:hidden">
        {RESOURCES.map(({ title, topic: t, Icon }) => {
          const dimmed = topic !== "All" && topic !== t;
          return (
            <li
              key={title}
              className={`flex items-center gap-3 rounded-xl border border-border bg-surface/80 px-4 py-3 transition-opacity ${dimmed ? "opacity-40" : ""}`}
            >
              <Icon className="size-4 shrink-0 text-subtle" aria-hidden />
              <span className="text-sm text-ink">
                {title.replace("\n", " ")}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
