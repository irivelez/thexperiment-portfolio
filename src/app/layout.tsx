import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TheXperiment — Irina Vélez",
  description:
    "From corporate engineer to AI entrepreneur. 25+ experiments, 5 chapters, one story. Building the first AI-driven business from LATAM, in public.",
  openGraph: {
    title: "TheXperiment — Irina Vélez",
    description:
      "From corporate engineer to AI entrepreneur. The origin story of a movement.",
    url: "https://thexperiment.dev",
    siteName: "TheXperiment",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TheXperiment — Irina Vélez",
    description:
      "From corporate engineer to AI entrepreneur. 25+ experiments, one story.",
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
      className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
