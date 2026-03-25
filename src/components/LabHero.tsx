"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function LabHero() {
  const ref = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Counter ticks up
      tl.from(counterRef.current, {
        textContent: 0,
        duration: 2.2,
        snap: { textContent: 1 },
        ease: "power2.out",
      })
        // Context line
        .from(
          ".hero-context",
          { y: 10, opacity: 0, duration: 0.5 },
          "-=1.2"
        )
        // Words reveal
        .from(
          ".hero-word",
          { y: 36, opacity: 0, duration: 0.7, stagger: 0.05 },
          "-=0.8"
        )
        // Stats
        .from(
          ".hero-stat",
          { y: 10, opacity: 0, duration: 0.5, stagger: 0.08 },
          "-=0.6"
        )
        // CTA
        .from(".hero-cta", { y: 10, opacity: 0, duration: 0.4 }, "-=0.2")
        // Top bar
        .from(
          ".hero-bar",
          { opacity: 0, duration: 0.6 },
          "-=0.4"
        );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Top bar */}
      <div className="hero-bar absolute top-0 left-0 right-0 flex justify-between items-center px-6 md:px-16 lg:px-24 py-8 z-10">
        <span className="font-mono text-[11px] tracking-[0.2em] text-text-muted uppercase">
          TheXperiment
        </span>
        <span className="font-mono text-[11px] text-text-muted">
          @irivelez
        </span>
      </div>

      {/* Background accent line */}
      <div className="absolute top-0 left-[64px] w-[1px] h-full bg-gradient-to-b from-transparent via-accent-gold/10 to-transparent hidden lg:block" />

      <div className="relative z-10 max-w-5xl">
        {/* Big counter */}
        <div className="mb-4 md:mb-6 leading-none">
          <span
            ref={counterRef}
            className="font-mono font-medium text-text-primary tracking-tighter"
            style={{ fontSize: "clamp(7rem, 18vw, 16rem)" }}
          >
            25
          </span>
        </div>

        {/* Context line */}
        <p className="hero-context font-mono text-[11px] tracking-[0.15em] uppercase text-text-muted mb-6">
          AI experiments by <span className="text-text-secondary">Irina Vélez</span> — from first API call to robots and blockchain agents
        </p>

        {/* Tagline */}
        <div className="mb-8 md:mb-10 overflow-hidden">
          <p style={{ fontSize: "var(--step-2)" }} className="leading-relaxed">
            <span className="hero-word inline-block text-text-secondary">
              experiments&nbsp;
            </span>
            <span className="hero-word inline-block text-text-secondary">
              logged.
            </span>
            <br />
            <span className="hero-word inline-block text-text-muted">
              The&nbsp;
            </span>
            <span className="hero-word inline-block text-text-muted">
              ones&nbsp;
            </span>
            <span className="hero-word inline-block text-text-muted">
              that&nbsp;
            </span>
            <span className="hero-word inline-block text-accent-gold font-display italic">
              shipped.&nbsp;
            </span>
            <span className="hero-word inline-block text-text-muted">
              The&nbsp;
            </span>
            <span className="hero-word inline-block text-text-muted">
              ones&nbsp;
            </span>
            <span className="hero-word inline-block text-text-muted">
              that&nbsp;
            </span>
            <span className="hero-word inline-block text-text-muted">
              didn&apos;t.
            </span>
            <br />
            <span className="hero-word inline-block text-text-primary">
              All&nbsp;
            </span>
            <span className="hero-word inline-block text-text-primary">
              of&nbsp;
            </span>
            <span className="hero-word inline-block text-text-primary">
              them.
            </span>
          </p>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap gap-6 md:gap-8 mb-12 md:mb-16">
          <div className="hero-stat flex items-center gap-2 font-mono text-xs">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-60" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-green" />
            </span>
            <span className="text-text-muted">03 live</span>
          </div>
          <div className="hero-stat flex items-center gap-2 font-mono text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-gold" />
            <span className="text-text-muted">06 shipped</span>
          </div>
          <div className="hero-stat flex items-center gap-2 font-mono text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-bg-subtle" />
            <span className="text-text-muted">16 experiments</span>
          </div>
        </div>

        {/* CTA */}
        <a
          href="#phase-1"
          className="hero-cta group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.15em] uppercase text-text-muted hover:text-accent-gold transition-colors duration-300"
        >
          Enter the lab
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            className="transition-transform group-hover:translate-y-0.5"
          >
            <path
              d="M8 3L8 13M8 13L13 8M8 13L3 8"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-[1px] h-10 bg-gradient-to-b from-transparent via-text-muted/30 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
