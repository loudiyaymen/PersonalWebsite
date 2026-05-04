// CDN icon URLs for technologies used across projects.
// devicons: coloured brand icons — work on both dark and light backgrounds.
// simpleicons (SI): monochrome SVGs. Append /{hex} to force a fill colour.
//   Icons tagged with e8e6e0 appear light on dark bg; the CSS rule
//   `html.light img[data-muted]` inverts them for light mode.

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
  "BUN":            `${SI}/bun/C17B22`,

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

  // ── Infrastructure ─────────────────────────────────────────────────────
  "DOCKER":         `${DI}/docker/docker-original.svg`,
};
