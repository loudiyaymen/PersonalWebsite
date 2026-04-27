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
