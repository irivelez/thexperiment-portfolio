"use client";

import { LabHero } from "@/components/LabHero";
import { LabNav } from "@/components/LabNav";
import { PhaseSection } from "@/components/PhaseSection";
import { AliveNow } from "@/components/AliveNow";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLenis } from "@/hooks/useLenis";
import { phases, chapterToPhase } from "@/data/phases";
import { Project } from "@/data/types";
import projectsData from "@/data/projects.json";

const projects = projectsData as Project[];

// Exclude the 3 "alive" projects from phase grids (they get their own section)
const aliveIds = new Set(["towermind", "pitch-pulse", "techpulse"]);

function getPhaseProjects(phaseId: number): Project[] {
  return projects
    .filter((p) => chapterToPhase(p.chapter) === phaseId && !aliveIds.has(p.id))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export default function Home() {
  useLenis();
  useScrollReveal();

  return (
    <main className="relative z-10">
      <ScrollProgress />
      <LabNav />
      <LabHero />

      {phases.map((phase, i) => (
        <PhaseSection
          key={phase.slug}
          phase={phase}
          projects={getPhaseProjects(phase.id)}
          isLast={i === phases.length - 1}
        />
      ))}

      <AliveNow />
      <Footer />
    </main>
  );
}
