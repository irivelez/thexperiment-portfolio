"use client";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 hero-glow">
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 flex justify-between items-center px-6 md:px-16 lg:px-24 py-8">
        <span className="font-display text-sm tracking-[0.3em] uppercase text-text-muted">
          TheXperiment
        </span>
        <span className="text-xs text-text-muted">
          @irivelez
        </span>
      </div>

      {/* Main content */}
      <div className="max-w-5xl">
        <p className="reveal text-text-secondary text-sm md:text-base tracking-[0.2em] uppercase mb-6">
          From corporate engineer to AI entrepreneur
        </p>

        <h1
          className="reveal font-display font-bold leading-[0.95] tracking-tight mb-8"
          style={{ fontSize: "var(--step-6)" }}
        >
          <span className="text-text-primary">I didn&apos;t wait for </span>
          <span className="text-accent-gold">permission</span>
          <span className="text-text-primary">
            {" "}to reinvent myself.
          </span>
        </h1>

        <p
          className="reveal text-text-secondary max-w-2xl leading-relaxed mb-12"
          style={{ fontSize: "var(--step-1)" }}
        >
          25+ experiments. 6 chapters. One story of a Colombian engineer who
          left the corporate world, went to Finland, and is now building AI
          from San Francisco.
        </p>

        <div className="reveal flex items-center gap-6">
          <a
            href="#the-engineer"
            className="inline-flex items-center gap-3 border border-accent-gold text-accent-gold px-6 py-3 text-sm tracking-wide uppercase font-display hover:bg-accent-gold hover:text-bg-deep transition-colors duration-300"
          >
            Start the story
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3L8 13M8 13L13 8M8 13L3 8" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </a>
          <span className="text-text-muted text-xs">Scroll to explore</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-accent-gold to-transparent opacity-40 animate-pulse" />
      </div>
    </section>
  );
}
