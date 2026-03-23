"use client";

import { useState, useEffect } from "react";
import { chapters } from "@/data/chapters";

export function ChapterNav() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const sections = document.querySelectorAll("[data-chapter]");
      const scrollY = window.scrollY + window.innerHeight / 3;

      sections.forEach((section, i) => {
        const el = section as HTMLElement;
        if (scrollY >= el.offsetTop) {
          setActiveChapter(i);
        }
      });

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? window.scrollY / docHeight : 0);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function scrollToChapter(slug: string) {
    const el = document.getElementById(slug);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-end gap-3">
      {/* Progress line */}
      <div className="absolute right-[5px] top-0 bottom-0 w-[1px] bg-bg-subtle">
        <div
          className="w-full bg-accent-gold transition-all duration-300 origin-top"
          style={{ height: `${scrollProgress * 100}%` }}
        />
      </div>

      {chapters.map((chapter, i) => (
        <button
          key={chapter.slug}
          onClick={() => scrollToChapter(chapter.slug)}
          className="group flex items-center gap-3 relative z-10"
          title={chapter.title}
        >
          <span
            className={`text-xs font-display tracking-wide transition-all duration-300 ${
              i === activeChapter
                ? "text-accent-gold opacity-100 translate-x-0"
                : "text-text-muted opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
            }`}
          >
            {chapter.title}
          </span>
          <div
            className={`w-[10px] h-[10px] rounded-full border transition-all duration-300 ${
              i === activeChapter
                ? "bg-accent-gold border-accent-gold scale-110"
                : "bg-transparent border-text-muted group-hover:border-text-secondary"
            }`}
          />
        </button>
      ))}
    </nav>
  );
}
