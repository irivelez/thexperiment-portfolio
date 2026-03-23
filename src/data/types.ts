export interface Project {
  id: string;
  name: string;
  chapter: number;
  chapter_name: string;
  date: string;
  one_liner: string;
  what_i_learned: string;
  featured: boolean;
  status: "experiment" | "shipped" | "active" | "evolved";
  ghost?: boolean;
  series?: string;
  tags: string[];
  tech: string[];
  key_tools: string[];
  ai_concepts: string[];
  links: {
    github?: string;
    live?: string;
    luma?: string;
    replit?: string;
    post?: string;
  };
}
