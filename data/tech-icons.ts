// CDN icon URLs for technologies used across projects.
// devicons: colored brand icons (good for well-known tech)
// simpleicons: monochrome, use /{hex} suffix to force a visible color on dark bg

const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const SI = "https://cdn.simpleicons.org";

export const TECH_ICONS: Record<string, string> = {
  // ── Languages ──────────────────────────────────────────────────────────
  "RUST":           `${SI}/rust/CE412B`,
  "GO":             `${DI}/go/go-original-wordmark.svg`,
  "TYPESCRIPT":     `${DI}/typescript/typescript-original.svg`,
  "JAVASCRIPT":     `${DI}/javascript/javascript-original.svg`,

  // ── Frontend ───────────────────────────────────────────────────────────
  "REACT":          `${DI}/react/react-original.svg`,
  "REACT NATIVE":   `${DI}/react/react-original.svg`,
  "TAILWIND CSS":   `${DI}/tailwindcss/tailwindcss-original.svg`,
  "FRAMER MOTION":  `${SI}/framer`,

  // ── Backend / runtime ──────────────────────────────────────────────────
  "NODE.JS":        `${DI}/nodejs/nodejs-original.svg`,
  "EXPRESS":        `${SI}/express/e8e6e0`,
  "EXPRESS.JS":     `${SI}/express/e8e6e0`,
  "BUN":            `${SI}/bun`,
  "GRPC":           `${SI}/grpc/e8e6e0`,

  // ── Desktop ────────────────────────────────────────────────────────────
  "TAURI":          `${SI}/tauri`,

  // ── Databases / ORM ───────────────────────────────────────────────────
  "POSTGRESQL":     `${DI}/postgresql/postgresql-original.svg`,
  "POSTGIS":        `${DI}/postgresql/postgresql-original.svg`,
  "MYSQL":          `${DI}/mysql/mysql-original.svg`,
  "MONGODB":        `${DI}/mongodb/mongodb-original.svg`,
  "REDIS":          `${DI}/redis/redis-original.svg`,
  "SQL SERVER":     `${DI}/microsoftsqlserver/microsoftsqlserver-original.svg`,
  "PRISMA ORM":     `${SI}/prisma/e8e6e0`,
  "DRIZZLE ORM":    `${SI}/drizzle`,
  "SUPABASE":       `${DI}/supabase/supabase-original.svg`,

  // ── AI / Cloud ─────────────────────────────────────────────────────────
  "OPENAI API":     `${SI}/openai/e8e6e0`,

  // ── Infrastructure ─────────────────────────────────────────────────────
  "DOCKER":         `${DI}/docker/docker-original.svg`,
};
