"use client";

import { motion, useReducedMotion } from "framer-motion";

function Orb({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute rounded-full pointer-events-none ${className}`}
    />
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  const item = {
    hidden:  { opacity: 0, y: reduce ? 0 : 28, filter: reduce ? "none" : "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)",
               transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };
  const container = {
    hidden:  {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Atmospheric orbs */}
      <Orb className="orb-a w-[520px] h-[520px] top-[8%] left-[-8%] blur-[130px] bg-[var(--orb-violet)]" />
      <Orb className="orb-b w-[420px] h-[420px] bottom-[10%] right-[-5%] blur-[110px] bg-[var(--orb-cyan)]" />
      <Orb className="orb-c w-[300px] h-[300px] top-[45%] right-[25%] blur-[90px] bg-[var(--orb-pink)]" />

      <div className="relative z-10 w-full max-w-section mx-auto px-6 md:px-10 py-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-content"
        >
          {/* Availability pill */}
          <motion.div variants={item} className="mb-8">
            <span className="inline-flex items-center gap-2.5 glass px-4 py-2 rounded-full text-sm font-sans text-muted">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" aria-hidden="true" />
              Available · Q3 2026 · Ottawa, Canada
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={item}
            className="font-display font-bold text-hero leading-[1.0] tracking-tight mb-5"
          >
            <span className="gradient-text">Aymen</span>
            <br />
            <span className="gradient-text">Loudiy.</span>
          </motion.h1>

          {/* Role */}
          <motion.p
            variants={item}
            className="text-lg md:text-xl font-sans text-muted max-w-lg leading-relaxed mb-10"
          >
            Full-stack &amp; systems engineer — Rust, Go, TypeScript.
            I build the parts that have to keep working at 3am.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap gap-4">
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-sans font-semibold text-sm text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_rgba(139,92,246,0.5)]"
              style={{ background: "var(--accent-gradient)" }}
            >
              See my work
              <span aria-hidden="true">↓</span>
            </button>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-sans font-semibold text-sm text-primary glass transition-all duration-300 hover:scale-105"
            >
              Get in touch
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <motion.div
          animate={reduce ? {} : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-[var(--glass-border)] flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
