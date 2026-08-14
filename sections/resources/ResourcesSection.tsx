import { Reveal } from "@/shared/Reveal";
import { DiscoveryCard } from "./DiscoveryCard";
import { KnowledgeOrbit } from "./KnowledgeOrbit";
import { TopicExplorer } from "./TopicExplorer";

export function ResourcesSection() {
  return (
    <section
      id="resources"
      aria-labelledby="resources-heading"
      className="relative overflow-hidden pt-section lg:pt-section-lg"
    >
      <div className="mx-auto grid max-w-page items-center gap-12 px-6 md:px-10 lg:grid-cols-[minmax(0,25rem)_1fr] lg:gap-8">
        <div>
          <Reveal>
            <p className="text-xs tracking-[0.18em] text-faint uppercase">
              Resources
            </p>
            <h2
              id="resources-heading"
              className="mt-6 font-serif text-section text-ink"
            >
              Everything you need to turn{" "}
              <em className="text-accent">complexity</em> into{" "}
              <em className="text-accent">clarity</em>.
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-8 max-w-md text-lead text-muted">
              Explore templates, insights, and AI-curated knowledge to help your
              team work smarter and achieve more.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <DiscoveryCard />
          </Reveal>
        </div>

        <Reveal delay={100}>
          <KnowledgeOrbit />
        </Reveal>
      </div>

      <TopicExplorer />
    </section>
  );
}
