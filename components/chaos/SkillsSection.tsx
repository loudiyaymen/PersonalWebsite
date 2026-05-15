"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/data/skills";

/* assign a chaotic size and color to each skill deterministically */
const SIZES = ["text-sm", "text-base", "text-lg", "text-xl", "text-2xl", "text-sm", "text-base", "text-3xl", "text-sm", "text-lg", "text-2xl", "text-sm"];
const COLORS = ["var(--fg)", "var(--mg)", "var(--cy)", "var(--fg)", "var(--ye)", "var(--fg)", "var(--pu)", "var(--fg)", "var(--mg)", "var(--fg)", "var(--cy)", "var(--fg)"];

export default function SkillsSection() {
  const reduce = useReducedMotion();

  const allSkills = skills.flatMap((g) => g.items);

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">

      <div className="max-w-[1100px] mx-auto px-6 md:px-12">

        {/* ── header ─────────────────────────────────────────────────────── */}
        <motion.div
          className="mb-16"
          initial={reduce ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] mb-3" style={{ color: "var(--ye)" }}>
            04 / SKILLS
          </p>
          <h2
            className="font-display font-black text-[clamp(36px,6vw,80px)] leading-none uppercase"
            style={{ letterSpacing: "-0.03em", color: "var(--fg)" }}
          >
            WHAT I
            <br />
            <span className="text-outline-mg">KNOW</span>
          </h2>
        </motion.div>

        {/* ── terminal block ─────────────────────────────────────────────── */}
        <motion.div
          className="border p-6 md:p-8 font-mono"
          style={{ borderColor: "var(--border)", background: "var(--glass-bg)" }}
          initial={reduce ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          {/* terminal header */}
          <div className="flex items-center gap-2 mb-5 pb-4 border-b" style={{ borderColor: "var(--border)" }}>
            <div className="w-3 h-3 rounded-full" style={{ background: "var(--mg)" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "var(--ye)" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "var(--cy)" }} />
            <span className="ml-3 text-xs" style={{ color: "var(--text-muted)" }}>loudiy@portfolio ~ </span>
          </div>

          {/* ls output per category */}
          {skills.map((group, gi) => (
            <motion.div
              key={group.cat}
              className="mb-5"
              initial={reduce ? {} : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.12 }}
            >
              <p className="text-sm mb-2" style={{ color: "var(--mg)" }}>
                $ ls {group.cat.toLowerCase()}/
              </p>
              <div className="pl-4 flex flex-wrap gap-x-6 gap-y-1">
                {group.items.map((skill) => (
                  <motion.span
                    key={skill}
                    className="text-sm cursor-default transition-colors duration-150"
                    style={{ color: "var(--text-muted)" }}
                    whileHover={reduce ? {} : { color: "var(--cy)", scale: 1.05 }}
                  >
                    {skill.toLowerCase()}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}

          <p className="text-sm mt-2" style={{ color: "var(--mg)" }}>
            $ <span className="blink">_</span>
          </p>
        </motion.div>

        {/* ── word explosion beneath ─────────────────────────────────────── */}
        <motion.div
          className="mt-16 flex flex-wrap gap-x-4 gap-y-3 items-baseline"
          initial={reduce ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ delay: 0.3 }}
        >
          {allSkills.map((skill, i) => (
            <motion.span
              key={`${skill}-${i}`}
              className={`font-display font-black uppercase leading-none select-none ${SIZES[i % SIZES.length]}`}
              style={{ color: COLORS[i % COLORS.length], opacity: 0.7 }}
              whileHover={reduce ? {} : { opacity: 1, scale: 1.08, color: "var(--mg)" }}
              transition={{ duration: 0.15 }}
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
