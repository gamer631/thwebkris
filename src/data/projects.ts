export type ProjectStatus = "In development" | "Repository" | "Foundation";

export type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  status: ProjectStatus;
  href: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    number: "01",
    name: "NP.ai",
    category: "AI / Machine learning",
    description:
      "An evolving AI platform exploring a multi-model foundation, developer tooling and a broader product ecosystem.",
    status: "In development",
    href: "https://github.com/gamer631/np-ai",
    tags: ["Python", "AI", "Engineering"],
  },
  {
    number: "02",
    name: "API Security Lab",
    category: "Security research",
    description:
      "A repository dedicated to hands-on API security learning and experimentation.",
    status: "Repository",
    href: "https://github.com/gamer631/api-security-lab",
    tags: ["Security", "APIs", "Research"],
  },
  {
    number: "03",
    name: "THWEBKRIS",
    category: "Personal web portfolio",
    description:
      "The home repository for this portfolio rebuild. The new Next.js foundation is being established in public.",
    status: "Foundation",
    href: "https://github.com/gamer631/thwebkris",
    tags: ["Next.js", "TypeScript", "Creative development"],
  },
];