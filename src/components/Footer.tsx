"use client";

export function Footer() {
  return (
    <footer className="relative py-24 md:py-32 px-6 md:px-16 lg:px-24 border-t border-bg-subtle">
      <div className="max-w-5xl mx-auto">
        {/* CTA */}
        <div className="reveal mb-16">
          <p className="text-text-muted text-sm tracking-[0.2em] uppercase mb-4 font-display">
            What&apos;s next
          </p>
          <h2
            className="font-display font-bold text-text-primary leading-[1.05] mb-6"
            style={{ fontSize: "var(--step-4)" }}
          >
            The experiments are becoming{" "}
            <span className="text-accent-gold">startups.</span>
          </h2>
          <p className="text-text-secondary max-w-xl leading-relaxed mb-10" style={{ fontSize: "var(--step-0)" }}>
            I&apos;m building the first AI-driven business from LATAM, in
            public. Follow the journey.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://www.linkedin.com/in/irivelez/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-accent-gold text-accent-gold px-6 py-3 text-sm tracking-wide uppercase font-display hover:bg-accent-gold hover:text-bg-deep transition-colors duration-300"
            >
              LinkedIn
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M1 13L13 1M13 1H5M13 1V9" />
              </svg>
            </a>
            <a
              href="https://github.com/irivelez"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-text-muted text-text-secondary px-6 py-3 text-sm tracking-wide uppercase font-display hover:border-text-secondary hover:text-text-primary transition-colors duration-300"
            >
              GitHub
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M1 13L13 1M13 1H5M13 1V9" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-8 border-t border-bg-subtle">
          <div>
            <p className="font-display text-text-primary text-sm">
              Irina V&eacute;lez
            </p>
            <p className="text-text-muted text-xs mt-1">
              San Francisco &middot; Originally from Colombia
            </p>
          </div>
          <p className="text-text-muted text-xs">
            Built with curiosity, shipped with grit.
          </p>
        </div>
      </div>
    </footer>
  );
}
