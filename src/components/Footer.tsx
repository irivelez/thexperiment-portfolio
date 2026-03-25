"use client";

export function Footer() {
  return (
    <footer className="relative">
      {/* CTA section */}
      <section className="relative py-20 md:py-28 px-6 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto">
          <div className="reveal">
            <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-text-muted mb-4">
              Status
            </p>
            <h2
              className="font-display italic text-text-primary leading-[1.1] mb-6"
              style={{ fontSize: "var(--step-4)" }}
            >
              The experiments are becoming{" "}
              <span className="text-accent-gold">startups.</span>
            </h2>

            <p
              className="text-text-secondary leading-relaxed mb-10 max-w-lg"
              style={{ fontSize: "var(--step-0)" }}
            >
              What started as API calls and broken notebooks is turning into
              real products, real users, real revenue. Built from LATAM, now in San Francisco. All in public.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.linkedin.com/in/irina-velez/?locale=en_US"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 bg-accent-gold text-bg-deep px-6 py-3 font-mono text-[11px] tracking-[0.12em] uppercase font-medium hover:bg-accent-gold/90 transition-colors duration-300"
              >
                Follow on LinkedIn
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <path d="M1 13L13 1M13 1H5M13 1V9" />
                </svg>
              </a>
              <a
                href="https://github.com/irivelez"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-text-muted/40 text-text-secondary px-6 py-3 font-mono text-[11px] tracking-[0.12em] uppercase hover:border-text-secondary hover:text-text-primary transition-colors duration-300"
              >
                GitHub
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
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom bar */}
      <div className="border-t border-bg-subtle/30">
        <div className="max-w-5xl mx-auto px-6 md:px-16 lg:px-24 py-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div className="flex items-center gap-3">
              <span className="font-display text-text-primary text-sm italic">
                Irina V&eacute;lez
              </span>
              <span className="font-mono text-[10px] text-text-muted">
                SF &middot; From Colombia
              </span>
            </div>
            <a
              href="https://irinavelez.com"
              className="font-mono text-[11px] text-text-muted hover:text-accent-gold transition-colors"
            >
              Read the manifesto &rarr;
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
