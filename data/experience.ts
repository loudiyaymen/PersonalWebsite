export interface ExperienceEntry {
  date: string;
  company: string;
  role: string;
  location: string;
  bullets: string[];
  tech: string[];
}

export const experience: ExperienceEntry[] = [
  {
    date: "2025 — MAY 2026",
    company: "Algonquin College",
    role: "Full Stack Developer",
    location: "Ottawa, ON",
    bullets: [
      "Architected a cross-platform iOS/Android campus navigation & SOS app with indoor routing and real-time emergency dispatch.",
      "Built a Dijkstra-based pathfinding engine over a 2D Cartesian graph to compute optimized multi-floor routes in under 50ms.",
      "Designed a PostGIS geospatial backend in Docker for efficient spatial querying; secured admin dashboard with role-based access control.",
      "Awarded 2nd place out of 100+ participants in an Algonquin College project competition.",
    ],
    tech: ["REACT NATIVE", "NODE.JS", "EXPRESS", "POSTGRESQL", "POSTGIS", "PRISMA ORM", "DOCKER"],
  },
  {
    date: "SEP 2025 — MAY 2026",
    company: "Algonquin College",
    role: "Professor Assistant",
    location: "Ottawa, ON",
    bullets: [
      "Mentored 30+ students weekly and authored coding guides that cut recurring faculty intervention by ~20%.",
      "Built an inclusive learning environment modeling professional communication and project management practices.",
    ],
    tech: [],
  },
  {
    date: "JAN 2025 — JUN 2025",
    company: "HEAS Architecture & Interior Design",
    role: "Full Stack Developer",
    location: "Ottawa, ON",
    bullets: [
      "Delivered a production platform with 20+ dynamic routes, custom masonry galleries, and sub-2s load times for 300+ high-res assets.",
      "Architected routing and data models that reduced future content-section development time by ~60%.",
    ],
    tech: ["REACT", "TAILWIND CSS", "NODE.JS", "REST APIS"],
  },
  {
    date: "FEB 2023 — PRESENT",
    company: "Loginfo",
    role: "Software Developer",
    location: "Casablanca, Morocco",
    bullets: [
      "Developed an Electron app parsing large XML files into optimized JSON using SAX parser — 30% faster data processing.",
      "Implemented XPath-based mapping with DFS algorithm to integrate Workday and SAGE databases.",
      "Automated user approval workflows with real-time sync, reducing manual intervention by 90%.",
    ],
    tech: ["ELECTRON", "JAVASCRIPT", "XML/XPATH", "SQL", "NODE.JS"],
  },
];
