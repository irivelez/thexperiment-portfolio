"use client";

import { Hero } from "@/components/Hero";
import { ChapterNav } from "@/components/ChapterNav";
import { ChapterSection } from "@/components/ChapterSection";
import { Footer } from "@/components/Footer";
import { chapters } from "@/data/chapters";
import { Project } from "@/data/types";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLenis } from "@/hooks/useLenis";
import projectsData from "@/data/projects.json";

const projects = projectsData as Project[];

export default function Home() {
  useLenis();
  useScrollReveal();

  return (
    <main>
      <Hero />
      <ChapterNav />

      {chapters.map((chapter, i) => {
        const chapterProjects = projects.filter(
          (p) => p.chapter === chapter.id
        );

        return (
          <ChapterSection
            key={chapter.slug}
            chapter={chapter}
            projects={chapterProjects}
            isLast={i === chapters.length - 1}
          />
        );
      })}

      <Footer />
    </main>
  );
}
