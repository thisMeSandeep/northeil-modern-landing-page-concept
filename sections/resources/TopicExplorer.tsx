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

const TOPICS = [
  { label: "All", Icon: SparkleIcon },
  { label: "AI & Automation", Icon: MagicWandIcon },
  { label: "Teamwork", Icon: UsersThreeIcon },
  { label: "Productivity", Icon: TrendUpIcon },
  { label: "Leadership", Icon: FlagIcon },
  { label: "Strategy", Icon: TargetIcon },
];

const RESOURCES = [
  { title: "How Top Teams\nPlan Their Week", topic: "Productivity", Icon: CalendarCheckIcon, at: "top-[2%] left-[33%]", stem: 80 },
  { title: "Automate Updates\nwith AI", topic: "AI & Automation", Icon: FlagIcon, at: "top-[5%] left-[64%]", stem: 120 },
  { title: "Meeting Notes\nTemplate", topic: "Teamwork", Icon: NoteIcon, at: "top-[16%] left-[3%]", stem: 96 },
  { title: "AI Prompt\nLibrary", topic: "AI & Automation", Icon: MagicWandIcon, at: "top-[26%] left-[21%]", stem: 64 },
  { title: "Building a Culture\nof Clarity", topic: "Leadership", Icon: UsersThreeIcon, at: "top-[30%] left-[42%]", stem: 56 },
  { title: "The Focus\nFramework", topic: "Productivity", Icon: CrosshairIcon, at: "top-[34%] left-[68%]", stem: 72 },
  { title: "Project Brief\nTemplate", topic: "Strategy", Icon: FileTextIcon, at: "top-[56%] left-[4%]", stem: 60 },
  { title: "OKR Planning\nTemplate", topic: "Strategy", Icon: ChartLineIcon, at: "top-[58%] left-[40%]", stem: 52 },
  { title: "Decision Log\nTemplate", topic: "Leadership", Icon: TargetIcon, at: "top-[56%] left-[80%]", stem: 60 },
];

export function TopicExplorer() {
  const [topic, setTopic] = useState("All");

  return (
    <div className="mt-28">
      <div className="mx-auto max-w-page px-6 text-center md:px-10">
        <h3 className="font-serif text-3xl text-ink">Discover what matters</h3>
        <p className="mt-3 text-sm text-muted">
          Select a topic or let AI surface recommendations for you.
        </p>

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

      <div className="relative mt-12 h-[clamp(24rem,42vw,34rem)] w-full">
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
          {RESOURCES.map(({ title, topic: t, Icon, at, stem }) => {
            const dimmed = topic !== "All" && topic !== t;
            return (
              <div
                key={title}
                className={`absolute ${at} transition-opacity duration-300 ${dimmed ? "opacity-25" : "opacity-100"}`}
              >
                <div className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-surface/90 px-3.5 py-2.5 shadow-sm backdrop-blur-sm">
                  <Icon className="size-4 shrink-0 text-subtle" aria-hidden />
                  <span className="text-xs leading-tight whitespace-pre-line text-ink">
                    {title}
                  </span>
                </div>
                <div
                  className="ml-5 w-px bg-linear-to-b from-border to-transparent"
                  style={{ height: stem }}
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
