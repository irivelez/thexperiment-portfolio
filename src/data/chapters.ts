export interface Chapter {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  dateRange: string;
  emotion: string;
  description: string;
  pullQuote: string;
}

export const chapters: Chapter[] = [
  {
    id: 1,
    slug: "the-engineer",
    title: "The Engineer",
    subtitle: "The cloud girl in the corporate world",
    dateRange: "2013 — 2023",
    emotion: "confidence",
    description:
      "10+ years leading cloud transformations across 11 LATAM countries. Claro, Nokia, AWS. Always the translator between worlds — consultants and real teams, cloud and telco, English and Spanish.",
    pullQuote:
      "I already knew how to translate between worlds. I just didn't know the biggest translation was still ahead.",
  },
  {
    id: 2,
    slug: "the-leap",
    title: "The Leap",
    subtitle: "Finland",
    dateRange: "2023",
    emotion: "brave",
    description:
      "Left corporate. Flew to Finland to finish a Master's in Economics at Hanken School of Economics. Built ML models in R. Then one class changed everything — access to ArXiv, Hinton, Brynjolfsson, the Stanford AI Index. The AI paper wasn't just academic. It was the bridge.",
    pullQuote:
      "Near the North Pole, I found the thing that would define my next decade.",
  },
  {
    id: 3,
    slug: "first-experiments",
    title: "First Experiments",
    subtitle: "Baby steps with AI",
    dateRange: "2024",
    emotion: "messy",
    description:
      "First API calls. First RAG assistant. First app with Cursor. My laptop was a mess of installations, packages, Python versions. I didn't know what I was doing, but things worked.",
    pullQuote:
      "My laptop was a mess and I didn't know what I was doing. But it worked.",
  },
  {
    id: 4,
    slug: "the-awakening",
    title: "The Awakening",
    subtitle: "Multi-agent systems are the future",
    dateRange: "2025",
    emotion: "awakening",
    description:
      "AI Dev 2025 with Andrew Ng. CrewAI. The realization that multi-agent systems would change everything. First real projects with Claude Code. The tools were catching up to the vision.",
    pullQuote:
      "I saw the future at a conference. Then I came home and started building it.",
  },
  {
    id: 5,
    slug: "thexperiment",
    title: "TheXperiment",
    subtitle: "Building for others, live",
    dateRange: "2025",
    emotion: "generous",
    description:
      "I didn't want to invent problems that didn't exist. So I asked LinkedIn what people needed and built solutions live, every Friday. 7 experiments born from real problems, shipped in public.",
    pullQuote:
      "I asked people what they needed. Then I built it, live, in front of everyone.",
  },
  {
    id: 6,
    slug: "the-acceleration",
    title: "The Acceleration",
    subtitle: "San Francisco",
    dateRange: "2026 —",
    emotion: "explosive",
    description:
      "San Francisco. 13+ repos in 3 months. Hackathons, voice AI, robots, blockchain agents. The experiments are becoming startups. This chapter never closes.",
    pullQuote: "In SF, you can build things that feel like science fiction.",
  },
];
