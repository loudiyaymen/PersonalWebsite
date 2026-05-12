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
    desc: "Cross-platform campus navigation and SOS app. Indoor pathfinding in under 50ms over a hand-constructed Dijkstra graph; live emergency dispatch over WebSocket.",
    tech: ["REACT NATIVE", "NODE.JS", "EXPRESS", "POSTGRESQL", "POSTGIS", "PRISMA ORM", "DOCKER"],
    body: [
      "The problem: Algonquin College's multi-building, multi-floor layout had no digital indoor navigation. Students relied on static wall maps and emergency response depended on verbal location descriptions with no coordinates, no floor number, and no reliable way to route help.",
      "Built a Dijkstra-based pathfinding engine over a hand-constructed 2D Cartesian graph representing corridors, stairwells, and elevators across floors. Routes are computed in under 50ms even for multi-floor paths, with the graph stored as an adjacency list for O(1) neighbor lookup.",
      "PostGIS geospatial backend in Docker handles outdoor spatial queries; indoor and outdoor graph layers are unified into a single routing API so the mobile client never manages the transition between them.",
      "SOS module dispatches emergency events over a persistent WebSocket connection to an admin dashboard with role-based access. Campus security sees location, floor number, and timestamp in real time with no polling delay.",
      "React Native frontend shares routing logic across iOS and Android. Prisma ORM manages schema migrations as the campus node graph evolved through development; Docker Compose keeps the backend stack reproducible across team members.",
      "Awarded 2nd place out of 100+ participants in an Algonquin College project competition.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/Student-Algonquin-Mobile-Safety" }],
  },
  {
    num: "02",
    slug: "payroll-export-mapping-tool",
    title: "Payroll Export & Mapping Tool",
    meta: "Rust · Tauri · TypeScript",
    desc: "Desktop tool that validates and maps 30,000+ payroll rows to ERP-compatible formats, eliminating manual reconciliation and cutting prep time by 70–85% per cycle.",
    tech: ["RUST", "TAURI", "REACT", "TYPESCRIPT", "SQL SERVER"],
    body: [
      "The problem: payroll staff were manually reformatting export files in Excel before every ERP import cycle. 30,000+ rows, error-prone column mapping, and debit/credit imbalances that caused the import to silently reject batches.",
      "Built as a Tauri desktop app (Rust backend, React + TypeScript frontend) so it runs natively on Windows without a web server, a Node.js runtime, or any IT infrastructure change. The install is a single executable.",
      "Ingests raw payroll exports, validates field presence and type constraints, then maps columns to the target ERP schema via a configurable field-mapping layer. Mismatches surface as inline errors before any output file is written; the user fixes the source, not the output.",
      "Automated debit/credit balancing pass detects and corrects sign errors that would cause the ERP import to reject the batch. This eliminated 100% of the manual reconciliation step that previously blocked every import cycle.",
      "Configurable SFTP routing pushes finalized files to multiple directories in a single click, replacing a separate manual step that was repeated for each payroll file type.",
      "Reduced end-to-end payroll prep time by 70–85% per cycle. Under NDA; source not public.",
    ],
    links: [],
  },
  {
    num: "03",
    slug: "vaultsync",
    title: "VaultSync",
    meta: "Encrypted file transfer · Rust",
    desc: "Automated encrypted backup daemon with real-time folder monitoring. Files are AES-256-GCM encrypted before transfer; keys are zeroed from memory immediately after use.",
    tech: ["RUST"],
    body: [
      "Built to solve a concrete problem: moving sensitive files between machines over SFTP without trusting the transport layer. The server receives ciphertext only and cannot reconstruct the plaintext even with full filesystem access.",
      "Uses the notify crate (wraps inotify on Linux, FSEvents on macOS, ReadDirectoryChangesW on Windows) to watch source directories in real time. No polling interval, no missed events between cycles.",
      "Each file is encrypted with AES-256-GCM before transfer: a unique nonce per file, key derived from a configurable secret, and the ciphertext wrapped in a custom binary format that embeds original filename, size, and timestamp as authenticated metadata.",
      "Integrates the zeroize crate to wipe encryption keys from memory immediately after use. Residual key material in heap memory is a real attack vector on shared or cloud systems, and this makes it a non-issue.",
      "100% test correctness across all file types (binary, text, zero-byte, large files) via a round-trip test suite: encrypt, transfer, decrypt, byte-level diff against the original.",
      "Rust was the deliberate choice: no garbage collector means no unpredictable pauses during cryptographic operations, and the ownership model makes it structurally impossible to accidentally alias or copy key material.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/VaultSync" }],
  },
  {
    num: "04",
    slug: "micromaestro",
    title: "Micromaestro",
    meta: "Go · gRPC · React",
    desc: "Lightweight supply chain orchestration tool with a rule-based decision engine inspired by Kinaxis Maestro. Go + gRPC backend, React dashboard, scenario simulation.",
    tech: ["GO", "REACT", "TYPESCRIPT"],
    body: [
      "Inspired by Kinaxis Maestro, built to explore how much of a supply chain decision engine you can build without the enterprise price tag or the vendor lock-in.",
      "Rule-based engine evaluates inventory conditions (low stock threshold + supplier lead time exceeding the reorder window) and emits replenishment orders automatically. Rules are declared in a config layer, not scattered through business logic; changing a threshold doesn't require touching application code.",
      "Go backend exposes a gRPC API with Protocol Buffers for type-safe, efficient communication between services. The React + TypeScript dashboard consumes it via grpc-web, receiving real-time inventory state without a REST polling loop.",
      "Supports CSV and JSON inventory ingestion so the tool connects to existing data exports without a custom integration layer. Most supply chain data lives in spreadsheets, and that was a deliberate design constraint.",
      "Scenario simulation module lets you run what-if analysis against current inventory state, testing rule configurations before applying them to live data. Useful for catching over-ordering or stockout conditions before they happen.",
      "In-memory data store with the persistence layer behind an interface; a PostgreSQL migration path is planned and the swap requires no changes to business logic.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/micromaestro" }],
  },

  // ── Extended (revealed on Show More) ────────────────────────────────────
  {
    num: "05",
    slug: "ai-novel-translator",
    title: "AI Novel Translator",
    meta: "Full-stack · Node.js · OpenAI",
    desc: "Full-stack translation platform for 200+ novels. A 500-term translation memory intercepts OpenAI output for known terms, improving consistency by ~40%.",
    tech: ["NODE.JS", "EXPRESS.JS", "POSTGRESQL"],
    body: [
      "The problem: reading translated web novels is fragmented. Inconsistent character name rendering across chapters, multiple translators with different conventions, and no single place to follow a series. This platform centralizes it.",
      "Translation memory stores 500+ terms (character names, place names, genre-specific vocabulary) and intercepts OpenAI API calls to replace model-generated translations with authoritative mappings. The model handles prose; the memory enforces consistency. Improved translation accuracy by ~40%.",
      "Async translation pipeline processes chapters in parallel using a job queue, decoupling the write path from the OpenAI API round-trip. Throughput improved by 60% over synchronous request/response.",
      "PostgreSQL stores the novel catalog, chapter index, and translation memory. A dedicated status table tracks translation state per chapter so interrupted jobs resume from the last completed section, with no re-processing and no duplicate API calls.",
      "Express.js API layer handles 1,000+ concurrent requests; rate limiting and retry logic with exponential backoff ensure OpenAI API quota is never exceeded under sustained load.",
      "Reader interface with chapter pagination, reading progress persistence per user, and a term glossary sidebar that surfaces the translation memory in context.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/NovelTranslationIdea" }],
  },
  {
    num: "06",
    slug: "mbti-city-matcher",
    title: "MBTI City Matcher",
    meta: "React · Supabase · TypeScript",
    desc: "Personality quiz that maps MBTI types to real cities using a weighted scoring matrix across 50+ cities. Not a lookup table, a ranked output.",
    tech: ["REACT", "TYPESCRIPT", "SUPABASE", "TAILWIND CSS", "FRAMER MOTION"],
    body: [
      "Each MBTI dimension (E/I, S/N, T/F, J/P) is mapped to city characteristics (population density, cultural pace, infrastructure, openness) via a weighted scoring matrix. The result isn't a lookup table; it's a ranked score across 50+ cities that surfaces unexpected matches.",
      "Supabase handles authentication via magic link and persists quiz results per user, so people can retake the quiz and compare results over time. Serverless API routes proxy Supabase calls so credentials never reach the client.",
      "Framer Motion drives all quiz transitions: each question slides in on entry, answers animate on selection, and the city reveal uses a staged fade sequence timed to feel deliberate rather than instant.",
      "Deployed to Vercel; the entire stack (auth, database, storage) runs through Supabase so there's no backend infrastructure to manage.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/MBTI-city-matcher" }],
  },
  {
    num: "07",
    slug: "word-weaver",
    title: "Word Weaver",
    meta: "Bun · Elysia · pgvector",
    desc: "Full-stack writing tool with semantic search. pgvector stores OpenAI embeddings per document chunk; BullMQ queues async vectorization so the write path is never blocked.",
    tech: ["BUN", "DRIZZLE ORM", "REACT", "TYPESCRIPT", "DOCKER", "REDIS"],
    body: [
      "Built to explore what a writing tool feels like when search understands meaning instead of keywords, finding a note by concept rather than by remembering the exact phrase you used.",
      "pgvector extension stores OpenAI embeddings for each document chunk. Semantic search queries the vector index using cosine similarity, so a search for 'deadline pressure' surfaces notes about urgency even if neither word appears.",
      "BullMQ + Redis manages the async embedding pipeline. New and edited documents are queued for vectorization without blocking the write path; the user never waits for an OpenAI round-trip to save.",
      "Bun + Elysia backend: Bun's native TypeScript execution eliminates the build step in development, and Elysia provides end-to-end typed route definitions so request and response shapes are validated at the framework level.",
      "Drizzle ORM for schema-first database design: migrations are version-controlled, and schema types flow directly into the application layer without a separate type definition file for database models.",
      "Docker Compose orchestrates Postgres + pgvector, Redis, and the app server for a fully reproducible local environment. React + Vite frontend with TypeScript throughout.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/word-weaver" }],
  },
  {
    num: "08",
    slug: "heas-website",
    title: "HEAS Architecture Website",
    meta: "React · TypeScript · Tailwind CSS",
    desc: "Production architecture portfolio with 20+ data-driven routes and a custom masonry gallery. Sub-2s load times across 300+ high-resolution project images.",
    tech: ["REACT", "TYPESCRIPT", "TAILWIND CSS"],
    body: [
      "The challenge was performance and maintainability together: an architecture portfolio with hundreds of high-resolution images that needed to feel fast, and a content structure the studio could extend without touching component code.",
      "Masonry gallery preserves each image's natural aspect ratio using CSS aspect-ratio + object-cover: no distortion, no forced heights. The layout stays visually consistent regardless of whether an image is portrait, landscape, or square.",
      "Lazy loading via the native loading='lazy' attribute defers off-screen images until they approach the viewport. Combined with explicit width and height attributes to prevent layout shift, initial page load stays under 2s even on mobile despite the visual density.",
      "20+ routes are generated dynamically from a centralized data structure; one route template handles all project pages, news articles, and category views. Adding a new project section requires a single data entry, not a new component or route definition.",
      "This data-driven architecture reduced future content-section development time by ~60%. The studio can ship new work without a developer involved in the content update.",
      "Deployed to Vercel with automated CI; image assets are served through Vercel's CDN with aggressive cache headers, keeping repeat visits nearly instant.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/heas-website" }],
  },
  {
    num: "09",
    slug: "vps-monitor",
    title: "VPS Monitor",
    meta: "Go · CLI",
    desc: "Zero-dependency CLI for server health monitoring. Color-coded CPU and RAM reports with configurable thresholds, deployable on any machine with a single binary.",
    tech: ["GO"],
    body: [
      "Built after running a side project server blind for too long: a process leaked memory over several days and the first sign of a problem was the site going down. Needed something that could be dropped onto any Linux or macOS machine instantly, with no agent to install and no dashboard to configure.",
      "Polls CPU utilization and virtual memory at a configurable interval and prints timestamped reports to stdout with ANSI color codes: green for healthy, yellow for approaching threshold, red for critical. Readable at a glance.",
      "Thresholds are configurable at startup because a fixed alert percentage is meaningless across machines. A 512MB VPS and a 32GB dev box have completely different baselines for what 'high' means.",
      "Single static binary. No daemon, no config files required to get started. Cross-compiles to Linux arm64 for cheap cloud instances; scp the binary and run it. That's the entire deployment.",
      "Designed to be the first thing you check when something feels wrong, before reaching for htop or pulling up a full monitoring stack.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/vps-monitor" }],
  },
  {
    num: "10",
    slug: "mini-grep",
    title: "minigrep",
    meta: "Rust",
    desc: "Command-line file search in Rust. Pattern matching with case-insensitive support, the canonical Rust learning project implemented with production-quality error handling.",
    tech: ["RUST"],
    body: [
      "Built from the minigrep project in The Rust Programming Language. The goal wasn't to ship a grep replacement; it was to internalize idiomatic Rust before reaching for external crates, by building something small enough to hold in your head entirely.",
      "Implements case-sensitive and case-insensitive pattern matching across arbitrary text files. Search mode is controlled via the CASE_INSENSITIVE environment variable, keeping the CLI interface clean and composable with shell scripts.",
      "Error handling uses Result throughout and propagates up the call stack with context. No panics in library code; only at the binary entry point, where the error message is formatted for the user. Library code surfaces errors, binary code decides what to do with them.",
      "Configuration is parsed into a typed Config struct at startup: file path, query string, and search mode are validated before any file I/O happens. Invalid usage surfaces early with a clear message.",
      "Unit tests cover the core search functions directly without filesystem fixtures: fast to run, easy to reason about. A concrete example of the Rust convention of keeping logic in library code and keeping the binary thin.",
    ],
    links: [{ label: "GITHUB ↗", href: "https://github.com/loudiyaymen/mini-grep" }],
  },
];

export const FEATURED_COUNT = 4;
