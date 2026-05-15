"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experience } from "@/data/experience";

export default function ExperienceSection() {
  const reduce = useReducedMotion();

  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden">

      {/* ── big background text ─────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 font-display font-black leading-none select-none pointer-events-none uppercase"
        style={{ fontSize: "clamp(80px,20vw,260px)", color: "var(--fg)", opacity: 0.025, letterSpacing: "-0.05em", transform: "translate(-5%, 20%)" }}
      >
        EXP
      </div>

      <div className="max-w-[1100px] mx-auto px-6 md:px-12">

        {/* ── header ─────────────────────────────────────────────────────── */}
        <motion.div
          className="mb-16"
          initial={reduce ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] mb-3" style={{ color: "var(--cy)" }}>
            02 / EXPERIENCE
          </p>
          <h2
            className="font-display font-black text-[clamp(36px,6vw,80px)] leading-none uppercase"
            style={{ letterSpacing: "-0.03em", color: "var(--fg)" }}
          >
            WHERE I&apos;VE<br />
            <span className="text-outline-cy">BEEN</span>
          </h2>
        </motion.div>

        {/* ── zigzag entries ─────────────────────────────────────────────── */}
        <div className="flex flex-col gap-0">
          {experience.map((entry, i) => {
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={i}
                className={`relative flex gap-6 md:gap-12 items-start ${isLeft ? "flex-row" : "flex-row-reverse"} py-8 border-t`}
                style={{ borderColor: "var(--border)" }}
                initial={reduce ? {} : { opacity: 0, x: isLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* ── date stamp (outer column) ── */}
                <div className={`shrink-0 w-[120px] md:w-[180px] ${isLeft ? "text-left" : "text-right"}`}>
                  <span
                    className="font-display font-black leading-none block"
                    style={{
                      fontSize: "clamp(28px, 4vw, 52px)",
                      color: i % 2 === 0 ? "var(--mg)" : "var(--cy)",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {entry.date.split("—")[0].trim()}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] block mt-1" style={{ color: "var(--text-muted)" }}>
                    {entry.location}
                  </span>
                </div>

                {/* ── dot on the timeline ── */}
                <div className="relative flex items-start justify-center shrink-0 pt-2">
                  <div
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ background: i % 2 === 0 ? "var(--mg)" : "var(--cy)" }}
                  />
                </div>

                {/* ── content ── */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-1">
                    <h3 className="font-display font-bold text-xl md:text-2xl" style={{ color: "var(--fg)" }}>
                      {entry.company}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 border" style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
                      {entry.role}
                    </span>
                  </div>

                  {entry.bullets.length > 0 && (
                    <p className="font-sans text-sm leading-relaxed mt-2" style={{ color: "var(--text-muted)" }}>
                      {entry.bullets[0]}
                    </p>
                  )}

                  {entry.tech.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {entry.tech.slice(0, 4).map((t) => (
                        <span key={t} className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--text-muted)", opacity: 0.7 }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
