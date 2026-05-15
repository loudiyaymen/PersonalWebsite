"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";

const TILTS = ["-1.5deg", "1.8deg", "-0.8deg", "2.2deg", "-1.2deg", "0.9deg", "-2deg", "1.5deg", "-0.6deg", "1.1deg"];
const ACCENT_COLORS = ["var(--mg)", "var(--cy)", "var(--ye)", "var(--pu)", "var(--or)"];

export default function ProjectsSection() {
  const reduce = useReducedMotion();
  const featured = projects[0];
  const rest      = projects.slice(1);

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">

      {/* ── giant background number ─────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 font-display font-black leading-none select-none pointer-events-none"
        style={{ fontSize: "clamp(160px, 30vw, 380px)", color: "var(--fg)", opacity: 0.03, letterSpacing: "-0.06em", transform: "translate(8%, -12%)" }}
      >
        03
      </div>

      <div className="max-w-[1100px] mx-auto px-6 md:px-12">

        {/* ── header ─────────────────────────────────────────────────────── */}
        <motion.div
          className="mb-12"
          initial={reduce ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] mb-3" style={{ color: "var(--mg)" }}>
            03 / WORK
          </p>
          <h2
            className="font-display font-black text-[clamp(40px,7vw,90px)] leading-none uppercase"
            style={{ letterSpacing: "-0.03em", color: "var(--fg)" }}
          >
            SELECTED<br />
            <span className="text-outline-mg">PROJECTS</span>
          </h2>
        </motion.div>

        {/* ── featured card ──────────────────────────────────────────────── */}
        <motion.div
          initial={reduce ? {} : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <Link
            href={`/projects/${featured.slug}`}
            className="group relative block border overflow-hidden transition-all duration-300 hover:shadow-[0_0_60px_rgba(255,0,85,0.15)]"
            style={{ borderColor: "var(--fg)", background: "var(--glass-bg)" }}
          >
            {/* big project number behind */}
            <span
              aria-hidden="true"
              className="absolute top-0 right-4 font-display font-black leading-none select-none pointer-events-none"
              style={{ fontSize: "clamp(80px,14vw,180px)", color: "var(--mg)", opacity: 0.06, letterSpacing: "-0.05em", transform: "translateY(-10%)" }}
            >
              {featured.num}
            </span>

            {/* top accent bar */}
            <div className="h-1" style={{ background: "var(--mg)" }} />

            <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 relative z-10">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--mg)" }}>FEATURED</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--text-muted)" }}>· {featured.meta}</span>
                </div>
                <h3
                  className="font-display font-black text-3xl md:text-5xl leading-none uppercase mb-4"
                  style={{ letterSpacing: "-0.02em", color: "var(--fg)" }}
                >
                  {featured.title}
                </h3>
                <p className="font-sans text-base leading-relaxed max-w-xl" style={{ color: "var(--text-muted)" }}>
                  {featured.desc}
                </p>
              </div>
              <div className="flex flex-col justify-between shrink-0">
                <div className="flex flex-col gap-1.5">
                  {featured.tech.slice(0, 5).map((t) => (
                    <span key={t} className="font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
                      {t}
                    </span>
                  ))}
                </div>
                <span
                  className="font-mono text-sm uppercase tracking-widest mt-6 group-hover:text-[var(--mg)] transition-colors"
                  style={{ color: "var(--text-muted)" }}
                >
                  OPEN CASE STUDY →
                </span>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* ── tilted card grid ────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rest.map((p, i) => {
            const color = ACCENT_COLORS[i % ACCENT_COLORS.length];
            const tilt  = reduce ? "0deg" : TILTS[i % TILTS.length];

            return (
              <motion.div
                key={p.slug}
                initial={reduce ? {} : { opacity: 0, y: 24, rotate: tilt }}
                whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                whileHover={reduce ? {} : { rotate: "0deg", scale: 1.03, zIndex: 10 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: 0.5, originY: 0.5 }}
              >
                <Link
                  href={`/projects/${p.slug}`}
                  className="relative flex flex-col gap-3 p-6 h-full border overflow-hidden group block transition-shadow duration-300"
                  style={{ borderColor: "var(--border)", background: "var(--glass-bg)" }}
                >
                  {/* colored top accent */}
                  <div className="h-0.5 w-8 group-hover:w-full transition-all duration-500" style={{ background: color }} />

                  <div className="flex items-start justify-between gap-2">
                    <span
                      className="font-display font-black text-5xl leading-none select-none"
                      style={{ color, opacity: 0.15 }}
                      aria-hidden="true"
                    >
                      {p.num}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest mt-1" style={{ color: "var(--text-muted)" }}>
                      {p.tech[0]}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg leading-tight uppercase" style={{ letterSpacing: "-0.01em", color: "var(--fg)" }}>
                    {p.title}
                  </h3>

                  <p className="font-sans text-sm leading-relaxed line-clamp-3 flex-1" style={{ color: "var(--text-muted)" }}>
                    {p.desc}
                  </p>

                  <span className="font-mono text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity" style={{ color }}>
                    VIEW →
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
