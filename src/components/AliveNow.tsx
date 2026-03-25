"use client";

interface AliveProject {
  name: string;
  tagline: string;
  learned: string;
  github: string;
  live: string;
}

const alive: AliveProject[] = [
  {
    name: "TowerMind",
    tagline:
      "Physical AI concierge robot — 3-wheel robot with iPhone, ElevenLabs voice, Claude brain.",
    learned:
      "Built at a hackathon in 24 hours. Hardware + voice AI + LLM in one weekend.",
    github: "https://github.com/irivelez/towermind",
    live: "https://towermind.thexperiment.dev",
  },
  {
    name: "PitchPulse",
    tagline:
      "Pitch your startup in 60s and get roasted by AI personas of PG, Ben Horowitz, and Marc Andreessen.",
    learned:
      "Gemini Live API enables speech-to-speech AI that feels human. Voice is the next frontier.",
    github: "https://github.com/irivelez/pitch-pulse",
    live: "https://pitch-pulse-vmqeaehnja-uc.a.run.app",
  },
  {
    name: "TechPulse",
    tagline:
      "Daily AI intelligence briefing for LATAM professionals.",
    learned:
      "From a frustrated n8n workflow to a live product people visit daily.",
    github: "https://github.com/irivelez/techpulse",
    live: "https://techpulse.lat",
  },
];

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

export function AliveNow() {
  return (
    <section
      className="relative py-20 md:py-28 px-6 md:px-16 lg:px-24"
      aria-label="Live experiments"
    >
      <div className="max-w-5xl mx-auto">
        <div className="reveal mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-accent-green font-medium">
              Live now
            </span>
          </div>
          <h2
            className="font-display italic text-text-primary leading-[1.1]"
            style={{ fontSize: "var(--step-3)" }}
          >
            Experiments that became real.
          </h2>
        </div>

        <div className="reveal-stagger grid grid-cols-1 md:grid-cols-3 gap-4">
          {alive.map((project) => (
            <article key={project.name} className="alive-card p-5">
              {/* Status */}
              <div className="flex items-center gap-2 mb-4">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-60" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-green" />
                </span>
                <span className="font-mono text-[10px] text-accent-green uppercase tracking-wider">
                  running
                </span>
              </div>

              {/* Name */}
              <h3
                className="font-display italic text-text-primary mb-2"
                style={{ fontSize: "var(--step-1)" }}
              >
                {project.name}
              </h3>

              {/* Tagline */}
              <p className="text-text-secondary text-sm leading-relaxed mb-3">
                {project.tagline}
              </p>

              {/* Learned */}
              <p className="text-text-muted text-xs leading-relaxed font-display italic mb-4 pl-3 border-l border-accent-gold/20">
                {project.learned}
              </p>

              {/* Links */}
              <div className="flex items-center gap-4 mt-auto">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] text-text-muted hover:text-text-secondary transition-colors flex items-center gap-1.5"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                  >
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                  repo
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] text-accent-gold hover:text-accent-gold/80 transition-colors flex items-center gap-1.5"
                >
                  <ArrowIcon />
                  live
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
