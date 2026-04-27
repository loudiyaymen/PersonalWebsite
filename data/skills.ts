export interface SkillCategory {
  cat: string;
  items: string[];
}

export const skills: SkillCategory[] = [
  { cat: "LANGUAGES",  items: ["JAVASCRIPT", "TYPESCRIPT", "RUST", "GO", "SQL"] },
  { cat: "FRAMEWORKS", items: ["REACT", "REACT NATIVE", "NODE.JS", "EXPRESS", "TAILWIND CSS"] },
  { cat: "DATABASES",  items: ["POSTGRESQL", "POSTGIS", "MYSQL", "MONGODB", "PRISMA ORM"] },
  { cat: "TOOLS",      items: ["GIT", "GITHUB", "DOCKER", "REST APIS", "UNIT TESTING", "AGILE/SCRUM"] },
];

export const skillLinks: Record<string, string[]> = {
  "JAVASCRIPT":   ["TYPESCRIPT", "REACT", "REACT NATIVE", "NODE.JS", "EXPRESS"],
  "TYPESCRIPT":   ["JAVASCRIPT", "REACT", "REACT NATIVE", "NODE.JS", "EXPRESS"],
  "RUST":         [],
  "GO":           ["DOCKER"],
  "SQL":          ["POSTGRESQL", "POSTGIS", "MYSQL", "MONGODB"],
  "REACT":        ["JAVASCRIPT", "TYPESCRIPT", "TAILWIND CSS"],
  "REACT NATIVE": ["JAVASCRIPT", "TYPESCRIPT"],
  "NODE.JS":      ["JAVASCRIPT", "TYPESCRIPT", "EXPRESS"],
  "EXPRESS":      ["JAVASCRIPT", "TYPESCRIPT", "NODE.JS", "POSTGRESQL", "REST APIS"],
  "TAILWIND CSS": ["REACT"],
  "POSTGRESQL":   ["SQL", "POSTGIS", "PRISMA ORM", "EXPRESS"],
  "POSTGIS":      ["POSTGRESQL", "SQL"],
  "MYSQL":        ["SQL"],
  "MONGODB":      ["SQL"],
  "PRISMA ORM":   ["POSTGRESQL"],
  "GIT":          ["GITHUB"],
  "GITHUB":       ["GIT"],
  "DOCKER":       ["GO"],
  "REST APIS":    ["EXPRESS", "NODE.JS"],
  "UNIT TESTING": [],
  "AGILE/SCRUM":  [],
};
