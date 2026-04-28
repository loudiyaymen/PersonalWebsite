export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectEntry {
  num: string;
  title: string;
  meta: string;
  desc: string;
  tech: string[];
  body: string[];
  links: ProjectLink[];
}

export const projects: ProjectEntry[] = [
  {
    num: "01",
    title: "Payroll Export & Mapping Tool",
    meta: "Rust · Tauri · TypeScript",
    desc: "Validated and mapped 30,000+ payroll rows to ERP-compatible CSV/Excel, cutting prep time by 70–85%.",
    tech: ["RUST", "TAURI", "REACT", "TYPESCRIPT", "SQL SERVER"],
    body: [
      "Validated and mapped 30,000+ payroll rows to ERP-compatible CSV/Excel, cutting prep time by 70–85%.",
      "Configurable SFTP routing for one-click multi-directory distribution of 3+ payroll file types.",
      "Eliminated 100% of repetitive manual edits via automated debit/credit balancing.",
    ],
    links: [{ label: "DEMO ↗", href: "https://tinyurl.com/3nzux97y" }],
  },
  {
    num: "02",
    title: "VaultSync",
    meta: "Encrypted file transfer · Rust",
    desc: "Automated encrypted file transfer with real-time folder monitoring and AES-256-GCM encryption.",
    tech: ["RUST", "AES-256-GCM", "SFTP"],
    body: [
      "Automated encrypted file transfer with real-time folder monitoring and AES-256-GCM encryption.",
      "Custom encrypted format with embedded metadata; 100% test correctness across all file types.",
      "Integrated zeroize for post-execution key erasure, eliminating residual cryptographic attack vectors.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/VaultSync" }],
  },
  {
    num: "03",
    title: "AI Novel Translator",
    meta: "Full-stack · Node.js · OpenAI",
    desc: "Full-stack platform for 200+ novels with OpenAI-powered translation and a 500-term translation memory.",
    tech: ["NODE.JS", "EXPRESS.JS", "OPENAI API", "POSTGRESQL"],
    body: [
      "Full-stack platform for 200+ novels with OpenAI-powered translation (+60% throughput).",
      "500-term translation memory system improved accuracy by ~40%.",
      "Scalable Express.js APIs handling 1,000+ concurrent requests with stable performance.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/NovelTranslationIdea" }],
  },
  {
    num: "04",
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
    num: "05",
    title: "Micromaestro",
    meta: "Go · gRPC · React",
    desc: "Lightweight supply chain orchestration tool with a rule-based decision engine inspired by Kinaxis Maestro.",
    tech: ["GO", "GRPC", "REACT", "TYPESCRIPT", "PROTOCOL BUFFERS"],
    body: [
      "Rule-based decision engine evaluates inventory conditions and triggers automated replenishment orders.",
      "Go + gRPC backend communicates with a React + TypeScript dashboard via Protocol Buffers.",
      "In-memory data store with a planned PostgreSQL migration; designed as a learning-grade Maestro prototype.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/micromaestro" }],
  },
  {
    num: "06",
    title: "Word Weaver",
    meta: "Bun · Drizzle ORM · React",
    desc: "Full-stack writing tool with a Bun backend, Drizzle ORM schema migrations, and Docker Compose dev environment.",
    tech: ["BUN", "DRIZZLE ORM", "REACT", "TYPESCRIPT", "DOCKER"],
    body: [
      "Monorepo architecture with a Bun + Drizzle ORM backend and a React + Vite frontend.",
      "Schema-first database design with Drizzle migrations; Docker Compose for reproducible local development.",
      "TypeScript throughout for end-to-end type safety across the frontend/backend boundary.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/word-weaver" }],
  },
];
