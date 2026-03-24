"use client";

import Image from "next/image";

interface ChapterHeroProps {
  chapterId: number;
  alt: string;
}

const heroImages: Record<
  number,
  { src: string; position: string }
> = {
  2: { src: "/images/chapters/hero-ch2.jpg", position: "center 75%" },
  6: { src: "/images/chapters/hero-ch6.jpg", position: "center 30%" },
};

export function ChapterHero({ chapterId, alt }: ChapterHeroProps) {
  const hero = heroImages[chapterId];
  if (!hero) return null;

  return (
    <div className="relative w-full aspect-[16/7] md:aspect-[16/6] overflow-hidden mb-12 md:mb-16">
      {/* Image with editorial treatment */}
      <Image
        src={hero.src}
        alt={alt}
        fill
        sizes="100vw"
        className="chapter-hero-img"
        style={{ objectFit: "cover", objectPosition: hero.position }}
        priority={chapterId === 2}
      />

      {/* Editorial grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-[0.06]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Bottom gradient — text sits on dark */}
      <div className="absolute inset-0 bg-gradient-to-t from-bg-deep via-bg-deep/60 to-transparent" />

      {/* Top gradient — blend with previous section */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-deep/80 via-transparent to-transparent" />

      {/* Subtle gold tint on edges */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent-gold/[0.03] via-transparent to-accent-gold/[0.03]" />
    </div>
  );
}
