"use client";

import { Project } from "@/data/types";

function GithubIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M1 13L13 1M13 1H5M13 1V9" />
    </svg>
  );
}

interface ExperimentCardProps {
  project: Project;
  featured?: boolean;
  seriesItems?: Project[];
}

export function ExperimentCard({
  project,
  featured,
  seriesItems,
}: ExperimentCardProps) {
  const isGhost = project.ghost;
  const isLive = project.status === "active";

  return (
    <article
      className={`experiment-card p-4 md:p-5 ${featured ? "featured" : ""} ${
        isGhost ? "ghost" : ""
      }`}
    >
      {/* Top row: status + date */}
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <span className={`status-badge status-${project.status}`}>
            {project.status === "active"
              ? "live"
              : project.status}
          </span>
          {project.id === "ai-research-paper" && (
            <span className="font-mono text-[10px] tracking-wider uppercase text-accent-gold">
              the spark
            </span>
          )}
          {isGhost && (
            <span className="font-mono text-[10px] text-text-muted italic">
              no repo
            </span>
          )}
        </div>
        <time className="font-mono text-[10px] text-text-muted">
          {project.date}
        </time>
      </div>

      {/* Name */}
      <h3
        className="font-display text-text-primary italic leading-tight mb-2"
        style={{ fontSize: featured ? "var(--step-2)" : "var(--step-1)" }}
      >
        {project.name}
      </h3>

      {/* One liner */}
      <p className="text-text-secondary text-sm leading-relaxed mb-3">
        {project.one_liner}
      </p>

      {/* What I learned — the lab findings */}
      {featured && (
        <div className="mb-4 pl-3 border-l border-accent-gold/25">
          <p className="text-text-primary text-sm leading-relaxed font-display italic">
            {project.what_i_learned}
          </p>
        </div>
      )}

      {/* Series items */}
      {seriesItems && seriesItems.length > 0 && (
        <div className="mb-4 border border-bg-subtle/40 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted mb-2">
            {seriesItems.length} experiments born from this
          </p>
          {seriesItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 py-1.5 border-b border-bg-subtle/20 last:border-b-0"
            >
              <span className="text-text-secondary text-xs truncate">
                {item.name}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-[9px] text-text-muted">
                  {item.date}
                </span>
                {item.links.github && (
                  <a
                    href={item.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-muted hover:text-text-primary transition-colors"
                  >
                    <GithubIcon />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tech tags */}
      {featured && project.tech.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-[9px] text-text-muted bg-bg-subtle/60 px-2 py-0.5 tracking-wider uppercase"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {/* Links */}
      <div className="flex items-center gap-4">
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted text-xs hover:text-text-secondary transition-colors flex items-center gap-1.5"
          >
            <GithubIcon />
            <span className="font-mono text-[10px]">repo</span>
          </a>
        )}
        {project.links.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-gold text-xs hover:text-accent-gold/80 transition-colors flex items-center gap-1.5"
          >
            <ArrowIcon />
            <span className="font-mono text-[10px]">live</span>
          </a>
        )}
        {!project.links.github && project.links.post && (
          <a
            href={project.links.post}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted text-xs hover:text-accent-gold transition-colors flex items-center gap-1.5"
          >
            <ArrowIcon />
            <span className="font-mono text-[10px]">post</span>
          </a>
        )}
      </div>
    </article>
  );
}
