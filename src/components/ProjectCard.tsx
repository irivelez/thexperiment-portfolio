"use client";

import { Project } from "@/data/types";

function StatusBadge({ status }: { status: Project["status"] }) {
  const label = {
    experiment: "Experiment",
    shipped: "Shipped",
    active: "Active",
    evolved: "Evolved",
  }[status];

  return (
    <span
      className={`status-${status} text-[10px] tracking-[0.15em] uppercase border px-2 py-0.5 font-display`}
    >
      {label}
    </span>
  );
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const hasLive = !!project.links.live;
  const hasGithub = !!project.links.github;
  const isGhost = project.ghost;

  return (
    <div
      className={`group relative border border-bg-subtle p-6 md:p-8 transition-all duration-500 hover:border-accent-gold/30 hover:bg-bg-elevated/50 ${
        isGhost ? "ghost-card" : ""
      }`}
    >
      {/* Top row: status + date */}
      <div className="flex items-center justify-between mb-4">
        <StatusBadge status={project.status} />
        <span className="text-text-muted text-xs font-display">
          {project.date}
        </span>
      </div>

      {/* Project name */}
      <h3
        className="font-display font-bold text-text-primary mb-3 leading-tight"
        style={{ fontSize: "var(--step-2)" }}
      >
        {project.name}
        {isGhost && (
          <span className="text-text-muted text-sm font-normal ml-2">
            (no repo — story only)
          </span>
        )}
      </h3>

      {/* One liner */}
      <p className="text-text-secondary leading-relaxed mb-4" style={{ fontSize: "var(--step-0)" }}>
        {project.one_liner}
      </p>

      {/* What I learned — the gold */}
      <div className="border-l-2 border-accent-gold/40 pl-4 mb-6">
        <p className="text-text-primary text-sm leading-relaxed italic">
          {project.what_i_learned}
        </p>
      </div>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-[10px] text-text-muted bg-bg-subtle px-2 py-0.5 tracking-wide uppercase"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex items-center gap-4">
        {hasGithub && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-accent text-text-secondary text-sm hover:text-text-primary transition-colors flex items-center gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            GitHub
          </a>
        )}
        {hasLive && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="link-accent text-accent-gold text-sm hover:text-accent-gold/80 transition-colors flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 13L13 1M13 1H5M13 1V9" />
            </svg>
            Live
          </a>
        )}
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent-gold/20 to-transparent" />
      </div>
    </div>
  );
}
