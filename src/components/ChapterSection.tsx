"use client";

import { Chapter } from "@/data/chapters";
import { Project } from "@/data/types";
import { ChapterHero } from "./ChapterHero";
import { ProjectCard } from "./ProjectCard";
import { ProjectListItem } from "./ProjectListItem";

interface ChapterSectionProps {
  chapter: Chapter;
  projects: Project[];
  isLast?: boolean;
}

export function ChapterSection({ chapter, projects, isLast }: ChapterSectionProps) {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section
      id={chapter.slug}
      data-chapter={chapter.id}
      className="relative pt-16 md:pt-24 lg:pt-32 pb-24 md:pb-32 lg:pb-40"
    >
      {/* Chapter hero image */}
      <ChapterHero
        chapterId={chapter.id}
        alt={`${chapter.title} — ${chapter.subtitle}`}
      />

      {/* Chapter content */}
      <div className="max-w-5xl mx-auto px-6 md:px-16 lg:px-24">
        {/* Chapter number + date */}
        <div className="reveal flex items-center gap-4 mb-6">
          <span className="font-display text-accent-gold text-sm tracking-[0.3em] uppercase">
            Chapter {chapter.id}
          </span>
          <span className="w-8 h-[1px] bg-text-muted" />
          <span className="text-text-muted text-sm">{chapter.dateRange}</span>
        </div>

        {/* Title */}
        <h2
          className="reveal font-display font-bold text-text-primary leading-[1] tracking-tight mb-3"
          style={{ fontSize: "var(--step-5)" }}
        >
          {chapter.title}
        </h2>

        {/* Subtitle */}
        <p
          className="reveal text-text-secondary font-display leading-tight mb-10"
          style={{ fontSize: "var(--step-2)" }}
        >
          {chapter.subtitle}
        </p>

        {/* Description */}
        <p className="reveal text-text-secondary max-w-2xl leading-relaxed mb-6" style={{ fontSize: "var(--step-0)" }}>
          {chapter.description}
        </p>

        {/* Pull quote */}
        <blockquote className="reveal border-l-2 border-accent-gold pl-6 my-12 max-w-2xl">
          <p className="text-text-primary italic leading-relaxed" style={{ fontSize: "var(--step-1)" }}>
            &ldquo;{chapter.pullQuote}&rdquo;
          </p>
        </blockquote>

        {/* Featured projects */}
        {featured.length > 0 && (
          <div className="reveal-stagger grid gap-6 md:gap-8 mb-10">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

        {/* Remaining projects */}
        {rest.length > 0 && (
          <div className="reveal-stagger space-y-3">
            {rest.map((project) => (
              <ProjectListItem key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>

      {/* Living chapter indicator for Ch6 */}
      {isLast && (
        <div className="max-w-5xl mx-auto px-6 md:px-16 lg:px-24 mt-16">
          <div className="reveal flex items-center gap-3 text-text-muted text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-gold opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-gold" />
            </span>
            This chapter is still being written
          </div>
        </div>
      )}

      {/* Chapter divider */}
      {!isLast && (
        <div className="max-w-5xl mx-auto px-6 md:px-16 lg:px-24 mt-24">
          <div className="chapter-divider" />
        </div>
      )}
    </section>
  );
}
