export type LearningResource = {
  title: string;
  url: string;
  kind: "Course" | "Documentation" | "Article";
};

export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Tools"
  | "Language"
  | "Embedded Systems"
  | "Mobile App"
  | "Scraping & Automation"
  | "Desktop"
  | "Cybersecurity";

export type Skill = {
  id: string;
  label: string;
  category: SkillCategory;
  resources?: LearningResource[];
};

export const nodes: Skill[] = [
  {
    id: "typescript",
    label: "TypeScript",
    category: "Language",
  },
  {
    id: "python",
    label: "Python",
    category: "Language",
  },
  { id: "git", label: "Git", category: "Tools" },
  { id: "react", label: "React", category: "Frontend" },
  {
    id: "nextjs",
    label: "Next.js",
    category: "Frontend",
  },
  { id: "tailwind", label: "Tailwind CSS", category: "Frontend" },
  {
    id: "fastapi",
    label: "FastAPI",
    category: "Backend",
  },
  {
    id: "postgresql",
    label: "PostgreSQL",
    category: "Backend",
  },
  { id: "docker", label: "Docker", category: "Tools" },
];
