"use client";

import { useState, useEffect } from "react";
import { phases } from "@/data/phases";

export function LabNav() {
  const [activePhase, setActivePhase] = useState(-1);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const sections = document.querySelectorAll("[data-phase]");
      const scrollY = window.scrollY + window.innerHeight / 3;

      sections.forEach((section) => {
        const el = section as HTMLElement;
        const phaseId = parseInt(el.dataset.phase || "0", 10);
        if (scrollY >= el.offsetTop) {
          setActivePhase(phaseId);
        }
      });

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
      setScrollProgress(progress);

      // Update ambient glow CSS variable
      document.documentElement.style.setProperty(
        "--scroll-progress",
        String(progress)
      );
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function scrollToPhase(slug: string) {
    const el = document.getElementById(slug);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      {/* Mobile: top progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 lg:hidden">
        <div className="h-[2px] bg-bg-subtle/50">
          <div
            className="h-full bg-accent-gold transition-all duration-300"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>
      </div>

      {/* Desktop: sidebar dots */}
      <nav
        className="fixed right-6 xl:right-10 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-end gap-4"
        aria-label="Phase navigation"
      >
        {/* Progress line */}
        <div className="absolute right-[4.5px] top-0 bottom-0 w-[1px] bg-bg-subtle/60">
          <div
            className="w-full bg-accent-gold/40 transition-all duration-500 origin-top"
            style={{ height: `${scrollProgress * 100}%` }}
          />
        </div>

        {phases.map((phase) => (
          <button
            key={phase.slug}
            onClick={() => scrollToPhase(phase.slug)}
            className="group flex items-center gap-3 relative z-10"
            title={`Phase ${String(phase.id).padStart(2, "0")}: ${phase.name}`}
          >
            <span
              className={`font-mono text-[10px] tracking-wider uppercase transition-all duration-300 ${
                phase.id === activePhase
                  ? "text-accent-gold opacity-100 translate-x-0"
                  : "text-text-muted opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
              }`}
            >
              {phase.name}
            </span>
            <div
              className={`w-[10px] h-[10px] rounded-full border transition-all duration-300 ${
                phase.id === activePhase
                  ? "bg-accent-gold border-accent-gold scale-110"
                  : "bg-transparent border-text-muted/50 group-hover:border-text-secondary"
              }`}
            >
              {phase.isActive && phase.id === activePhase && (
                <span className="absolute inset-0 rounded-full bg-accent-gold animate-ping opacity-30" />
              )}
            </div>
          </button>
        ))}
      </nav>
    </>
  );
}
