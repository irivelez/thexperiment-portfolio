export interface Phase {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  dateRange: string;
  context: string;
  isActive?: boolean;
}

export const phases: Phase[] = [
  {
    id: 1,
    slug: "the-spark",
    name: "The Spark",
    tagline: "Where it started",
    dateRange: "2023",
    context:
      "A research paper near the North Pole. ML models in R. The first encounter with what AI could become.",
  },
  {
    id: 2,
    slug: "first-protocols",
    name: "First Protocols",
    tagline: "Learning to build",
    dateRange: "2024",
    context:
      "First API calls. First RAG. First app. Everything broke — but things kept working.",
  },
  {
    id: 3,
    slug: "systems",
    name: "Systems",
    tagline: "Multi-agent and building for others",
    dateRange: "2025",
    context:
      "Multi-agent changed everything. Started building for others — live, every Friday. First real client.",
  },
  {
    id: 4,
    slug: "acceleration",
    name: "Acceleration",
    tagline: "San Francisco",
    dateRange: "2026 —",
    context:
      "SF. Hackathons every weekend. Robots, voice AI, blockchain agents. What takes months elsewhere takes days here.",
    isActive: true,
  },
];

/** Map chapter number from projects.json to phase ID */
export function chapterToPhase(chapter: number): number {
  switch (chapter) {
    case 2:
      return 1;
    case 3:
      return 2;
    case 4:
    case 5:
      return 3;
    case 6:
      return 4;
    default:
      return 0;
  }
}
