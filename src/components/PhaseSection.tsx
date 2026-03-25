"use client";

import { Phase } from "@/data/phases";
import { Project } from "@/data/types";
import { ExperimentCard } from "./ExperimentCard";

interface PhaseSectionProps {
  phase: Phase;
  projects: Project[];
  isLast?: boolean;
}

export function PhaseSection({ phase, projects, isLast }: PhaseSectionProps) {
  const featured = projects.filter((p) => p.featured);
  const seriesParent = featured.find(
    (p) => p.id === "thexperiment" && phase.id === 3
  );
  const seriesItems = projects.filter(
    (p) => p.series === "thexperiment" && phase.id === 3
  );
  const regular = projects.filter(
    (p) =>
      !p.featured && !(phase.id === 3 && p.series === "thexperiment")
  );

  return (
    <section
      id={phase.slug}
      data-phase={phase.id}
      className="relative pt-16 md:pt-24 pb-16 md:pb-24"
      aria-label={`Phase ${phase.id}: ${phase.name}`}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-16 lg:px-24 relative">
        {/* Phase header */}
        <div className="reveal mb-10 md:mb-14">
          {/* Phase number + date */}
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-accent-gold font-medium">
              Phase {String(phase.id).padStart(2, "0")}
            </span>
            <span className="w-8 h-[1px] bg-text-muted/30" />
            <span className="font-mono text-[11px] text-text-muted">
              {phase.dateRange}
            </span>
            {phase.isActive && (
              <span className="flex items-center gap-1.5 font-mono text-[10px] text-accent-green uppercase tracking-wider">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-60" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-green" />
                </span>
                active
              </span>
            )}
          </div>

          {/* Phase name */}
          <h2
            className="font-display italic text-text-primary leading-[1.1] tracking-tight mb-3"
            style={{ fontSize: "var(--step-4)" }}
          >
            {phase.name}
          </h2>

          {/* Context */}
          <p className="text-text-secondary leading-relaxed max-w-2xl" style={{ fontSize: "var(--step-0)" }}>
            {phase.context}
          </p>

          {/* Experiment count */}
          <p className="font-mono text-[11px] text-text-muted mt-4">
            {projects.length} experiment{projects.length !== 1 ? "s" : ""} logged
          </p>
        </div>

        {/* Featured experiments */}
        {featured.length > 0 && (
          <div className="reveal-stagger grid gap-4 mb-6">
            {featured.map((project) => (
              <ExperimentCard
                key={project.id}
                project={project}
                featured
                seriesItems={
                  project.id === seriesParent?.id ? seriesItems : undefined
                }
              />
            ))}
          </div>
        )}

        {/* Regular experiments — grid */}
        {regular.length > 0 && (
          <div className="reveal-stagger grid grid-cols-1 md:grid-cols-2 gap-3">
            {regular.map((project) => (
              <ExperimentCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>

      {/* Phase divider */}
      {!isLast && (
        <div className="max-w-5xl mx-auto px-6 md:px-16 lg:px-24 mt-16 md:mt-20">
          <div className="phase-divider" />
        </div>
      )}
    </section>
  );
}
