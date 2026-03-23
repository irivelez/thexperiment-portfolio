"use client";

import { Project } from "@/data/types";

interface ProjectListItemProps {
  project: Project;
}

export function ProjectListItem({ project }: ProjectListItemProps) {
  const hasLive = !!project.links.live;
  const hasGithub = !!project.links.github;

  return (
    <div className="group flex items-start md:items-center justify-between gap-4 py-4 border-b border-bg-subtle/50 hover:border-accent-gold/20 transition-colors">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <h4 className="font-display font-medium text-text-primary text-sm md:text-base truncate">
            {project.name}
          </h4>
          <span
            className={`status-${project.status} text-[9px] tracking-[0.15em] uppercase border px-1.5 py-0 font-display shrink-0`}
          >
            {project.status}
          </span>
          {project.series && (
            <span className="text-[9px] text-text-muted tracking-wide uppercase shrink-0">
              series
            </span>
          )}
        </div>
        <p className="text-text-muted text-xs md:text-sm truncate">
          {project.one_liner}
        </p>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span className="text-text-muted text-xs hidden md:block">
          {project.date}
        </span>
        {hasGithub && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-text-primary transition-colors"
            title="GitHub"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </a>
        )}
        {hasLive && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-gold hover:text-accent-gold/80 transition-colors"
            title="Live"
          >
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 13L13 1M13 1H5M13 1V9" />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}
