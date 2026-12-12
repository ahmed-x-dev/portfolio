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
  | "Cybersecurity"
  | "General";

export type Skill = {
  id: string;
  label: string;
  category: SkillCategory;
  resources?: LearningResource[];
};

export const nodes: Skill[] = [
  {
    id: "javascript",
    label: "JavaScript",
    category: "Language",
    resources: [
      {
        title: "javascript elzero part 1",
        url: "https://www.youtube.com/watch?v=gIGGhFlGgLI",
        kind: "Course",
      },
      {
        title: "javascript elzero part 2",
        url: "https://youtu.be/FKrfis1W1tk?si=A_-rdU_tu-IG2b16",
        kind: "Course",
      },
      {
        title: "RoadMap.sh",
        url: "https://roadmap.sh/javascript",
        kind: "Documentation",
      },
    ],
  },
  {
    id: "python",
    label: "Python",
    category: "Language",
    resources: [
      {
        title: "python OctuCode",
        url: "https://youtube.com/playlist?list=PLoP3S2S1qTfCUdNazAZY1LFALcUr0Vbs9&si=3pZ4igl-vzPtqCjl",
        kind: "Course",
      },
      {
        title: "roadmap.sh",
        url: "https://roadmap.sh/python",
        kind: "Documentation",
      },
      {
        title: "Python Elzero web school",
        url: "https://youtube.com/playlist?list=PLDoPjvoNmBAyE_gei5d18qkfIe-Z8mocs&si=sOFnUmFhjrCRneHk",
        kind: "Course",
      },
    ],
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
  { id: "html", label: "HTML", category: "Frontend" },
  { id: "css", label: "CSS", category: "Frontend" },
  { id: "typescript", label: "TypeScript", category: "Language" },
  { id: "zod", label: "Zod", category: "Frontend" },
  {
    id: "data structures & algorithms",
    label: "Data Structures & Algorithms",
    category: "General",
  },
  { id: "redis", label: "Redis", category: "Backend" },
  { id: "ux design", label: "UX design", category: "Frontend" },
  { id: "expressjs", label: "ExpressJS", category: "Backend" },
  { id: "nodejs", label: "NodeJS", category: "Backend" },
  { id: "nestjs", label: "NestJS", category: "Backend" },
];
