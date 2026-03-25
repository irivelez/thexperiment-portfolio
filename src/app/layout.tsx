import type { Metadata } from "next";
import { Newsreader, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import projectsData from "@/data/projects.json";

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  variable: "--font-newsreader",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TheXperiment — The Lab",
  description:
    "25 AI experiments by Irina Velez. From first API call to robots and blockchain agents. The lab notebook of an AI entrepreneur building from LATAM.",
  authors: [{ name: "Irina Velez", url: "https://irinavelez.com" }],
  openGraph: {
    title: "TheXperiment — The Lab",
    description:
      "25 AI experiments. The ones that shipped. The ones that didn't. All of them.",
    url: "https://thexperiment.dev",
    siteName: "TheXperiment",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TheXperiment — The Lab",
    description:
      "25 AI experiments. The ones that shipped. The ones that didn't. All of them.",
  },
  alternates: {
    canonical: "https://thexperiment.dev",
  },
};

// JSON-LD structured data for AI agents
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "TheXperiment",
  url: "https://thexperiment.dev",
  description:
    "25 AI experiments by Irina Velez. From first API call to robots and blockchain agents.",
  author: {
    "@type": "Person",
    name: "Irina Velez",
    url: "https://irinavelez.com",
    jobTitle: "AI Entrepreneur",
    knowsAbout: [
      "Artificial Intelligence",
      "Multi-Agent Systems",
      "Cloud Architecture",
      "Voice AI",
      "RAG Systems",
      "AI Agent Development",
    ],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Hanken School of Economics",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Universidad de los Andes",
      },
    ],
    sameAs: [
      "https://www.linkedin.com/in/irina-velez/",
      "https://github.com/irivelez",
    ],
  },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: projectsData.length,
    itemListElement: projectsData.map(
      (
        p: {
          name: string;
          one_liner: string;
          date: string;
          status: string;
          tech: string[];
          ai_concepts: string[];
          links: { github?: string; live?: string };
        },
        i: number
      ) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.name,
          description: p.one_liner,
          dateCreated: p.date,
          creator: { "@type": "Person", name: "Irina Velez" },
          keywords: [...p.tech, ...p.ai_concepts],
          ...(p.links.github && { codeRepository: p.links.github }),
          ...(p.links.live && { url: p.links.live }),
        },
      })
    ),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${manrope.variable} ${plexMono.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
