export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectEntry {
  num: string;
  slug: string;
  title: string;
  meta: string;
  desc: string;
  tech: string[];
  body: string[];
  links: ProjectLink[];
}

export const projects: ProjectEntry[] = [
  // ── Featured (shown by default) ─────────────────────────────────────────
  {
    num: "01",
    slug: "algonquingo",
    title: "AlgonquinGO",
    meta: "React Native · Node.js · PostGIS",
    desc: "Cross-platform iOS/Android campus navigation and SOS app with indoor routing, real-time emergency dispatch, and a PostGIS geospatial backend.",
    tech: ["REACT NATIVE", "NODE.JS", "EXPRESS", "POSTGRESQL", "POSTGIS", "PRISMA ORM", "DOCKER"],
    body: [
      "Architected a cross-platform iOS/Android campus navigation & SOS app with indoor routing and real-time emergency dispatch over WebSocket.",
      "Built a Dijkstra-based pathfinding engine over a 2D Cartesian graph to compute optimized multi-floor routes in under 50ms.",
      "Designed a PostGIS geospatial backend in Docker for efficient spatial querying; secured admin dashboard with role-based access control.",
      "Awarded 2nd place out of 100+ participants in an Algonquin College project competition.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/Student-Algonquin-Mobile-Safety" }],
  },
  {
    num: "02",
    slug: "payroll-export-mapping-tool",
    title: "Payroll Export & Mapping Tool",
    meta: "Rust · Tauri · TypeScript",
    desc: "Validated and mapped 30,000+ payroll rows to ERP-compatible CSV/Excel, cutting prep time by 70–85%.",
    tech: ["RUST", "TAURI", "REACT", "TYPESCRIPT", "SQL SERVER"],
    body: [
      "Validated and mapped 30,000+ payroll rows to ERP-compatible CSV/Excel, cutting prep time by 70–85%.",
      "Configurable SFTP routing for one-click multi-directory distribution of 3+ payroll file types.",
      "Eliminated 100% of repetitive manual edits via automated debit/credit balancing.",
    ],
    links: [],
  },
  {
    num: "03",
    slug: "vaultsync",
    title: "VaultSync",
    meta: "Encrypted file transfer · Rust",
    desc: "Automated encrypted file transfer with real-time folder monitoring and AES-256-GCM encryption.",
    tech: ["RUST"],
    body: [
      "Automated encrypted file transfer with real-time folder monitoring and AES-256-GCM encryption.",
      "Custom encrypted format with embedded metadata; 100% test correctness across all file types.",
      "Integrated zeroize for post-execution key erasure, eliminating residual cryptographic attack vectors.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/VaultSync" }],
  },
  {
    num: "04",
    slug: "micromaestro",
    title: "Micromaestro",
    meta: "Go · gRPC · React",
    desc: "Lightweight supply chain orchestration tool with a rule-based decision engine inspired by Kinaxis Maestro.",
    tech: ["GO", "REACT", "TYPESCRIPT"],
    body: [
      "Rule-based decision engine evaluates inventory conditions (low stock + long lead time) and triggers automated replenishment orders.",
      "Go + gRPC backend communicates with a React + TypeScript dashboard via Protocol Buffers; supports CSV/JSON inventory ingestion.",
      "Scenario simulation module for what-if analysis; in-memory data store with a planned PostgreSQL migration.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/micromaestro" }],
  },

  // ── Extended (revealed on Show More) ────────────────────────────────────
  {
    num: "05",
    slug: "ai-novel-translator",
    title: "AI Novel Translator",
    meta: "Full-stack · Node.js · OpenAI",
    desc: "Full-stack platform for 200+ novels with OpenAI-powered translation and a 500-term translation memory.",
    tech: ["NODE.JS", "EXPRESS.JS", "POSTGRESQL"],
    body: [
      "Full-stack platform for 200+ novels with OpenAI-powered translation (+60% throughput).",
      "500-term translation memory system improved accuracy by ~40%.",
      "Scalable Express.js APIs handling 1,000+ concurrent requests with stable performance.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/NovelTranslationIdea" }],
  },
  {
    num: "06",
    slug: "mbti-city-matcher",
    title: "MBTI City Matcher",
    meta: "React · Supabase · TypeScript",
    desc: "Personality quiz that maps MBTI types to real cities worldwide using a custom scoring algorithm.",
    tech: ["REACT", "TYPESCRIPT", "SUPABASE", "TAILWIND CSS", "FRAMER MOTION"],
    body: [
      "Personality quiz that maps MBTI types to real cities worldwide using a custom scoring algorithm.",
      "Supabase integration for auth and persistent user results; deployed to Vercel with serverless API routes.",
      "Framer Motion animations for smooth quiz transitions and result reveals.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/MBTI-city-matcher" }],
  },
  {
    num: "07",
    slug: "word-weaver",
    title: "Word Weaver",
    meta: "Bun · Elysia · pgvector",
    desc: "Full-stack writing tool with a Bun/Elysia backend, Drizzle ORM, BullMQ job queues, and pgvector for semantic search.",
    tech: ["BUN", "DRIZZLE ORM", "REACT", "TYPESCRIPT", "DOCKER", "REDIS"],
    body: [
      "Bun + Elysia backend with Drizzle ORM for schema-first database design and migrations.",
      "BullMQ + Redis for background job processing; pgvector extension for semantic vector search over user content.",
      "Docker Compose for fully containerized local development; React + Vite frontend with TypeScript throughout.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/word-weaver" }],
  },
  {
    num: "08",
    slug: "heas-website",
    title: "HEAS Architecture Website",
    meta: "React · TypeScript · Tailwind CSS",
    desc: "Production architecture portfolio with 20+ dynamic routes, custom masonry galleries, and sub-2s load times for 300+ high-res assets.",
    tech: ["REACT", "TYPESCRIPT", "TAILWIND CSS"],
    body: [
      "Delivered a production platform with 20+ dynamic routes, custom masonry galleries, and sub-2s load times for 300+ high-res assets.",
      "Architected routing and data models that reduced future content-section development time by ~60%.",
      "Deployed to Vercel with automated CI; optimized image loading pipeline for an architecture portfolio with large visual assets.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/heas-website" }],
  },
  {
    num: "09",
    slug: "vps-monitor",
    title: "VPS Monitor",
    meta: "Go · CLI",
    desc: "Lightweight system health monitoring CLI with ANSI color-coded CPU and RAM reports.",
    tech: ["GO"],
    body: [
      "Real-time CPU and virtual memory snapshots with dynamic timestamping per report.",
      "ANSI color-coded terminal output: green (healthy), yellow (warning), red (critical) based on configurable load thresholds.",
      "Minimal dependencies; runs on Linux and macOS with a single go run command.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/vps-monitor" }],
  },
  {
    num: "10",
    slug: "mini-grep",
    title: "minigrep",
    meta: "Rust",
    desc: "Command-line file search tool built following The Rust Programming Language — pattern matching with case-insensitive search support.",
    tech: ["RUST"],
    body: [
      "Command-line file search utility implementing the minigrep project from The Rust Programming Language.",
      "Supports case-sensitive and case-insensitive pattern matching across arbitrary text files.",
      "Demonstrates idiomatic Rust: error handling with Result, environment variable configuration, and unit testing.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/mini-grep" }],
  },
];

export const FEATURED_COUNT = 4;
