"use client";

import { motion, useReducedMotion } from "framer-motion";

const TECH = [
  "RUST", "GO", "TYPESCRIPT", "REACT", "NODE.JS", "POSTGRESQL",
  "DOCKER", "POSTGIS", "TAURI", "REACT NATIVE", "PRISMA", "REDIS", "EXPRESS",
];

export default function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-dvh flex flex-col justify-center overflow-hidden dot-grid">

      {/* ── floating geometric shapes ─────────────────────────────────────── */}
      {!reduce && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* big spinning circle — top right */}
          <div
            className="spin-slow absolute border border-dashed"
            style={{
              width: "clamp(240px,40vw,500px)",
              height: "clamp(240px,40vw,500px)",
              borderColor: "var(--mg)",
              borderRadius: "50%",
              top: "-80px", right: "-60px",
              opacity: 0.18,
            }}
          />
          {/* filled square — bottom left */}
          <div
            className="float-a absolute"
            style={{
              width: 64, height: 64,
              background: "var(--ye)",
              bottom: "12%", left: "5%",
              opacity: 0.25,
              transform: "rotate(22deg)",
            }}
          />
          {/* triangle — mid right */}
          <div
            className="float-b absolute"
            style={{
              width: 0, height: 0,
              borderLeft: "32px solid transparent",
              borderRight: "32px solid transparent",
              borderBottom: "54px solid var(--cy)",
              right: "8%", top: "40%",
              opacity: 0.22,
            }}
          />
          {/* pulse ring — bottom right corner */}
          <div
            className="absolute"
            style={{ width: 16, height: 16, borderRadius: "50%", background: "var(--mg)", right: "18%", bottom: "22%" }}
          >
            <div className="pulse-ring absolute inset-0 rounded-full" style={{ border: "2px solid var(--mg)" }} />
          </div>
        </div>
      )}

      {/* ── available badge ───────────────────────────────────────────────── */}
      <motion.div
        className="absolute top-20 right-6 md:right-12 z-10 flex items-center gap-2"
        initial={reduce ? {} : { opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <span
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ background: "var(--cy)" }}
          aria-hidden="true"
        />
        <span className="text-[11px] font-mono uppercase tracking-[0.2em]" style={{ color: "var(--text-muted)" }}>
          OPEN · Q3 2026
        </span>
      </motion.div>

      {/* ── name block ───────────────────────────────────────────────────── */}
      <div className="relative px-6 md:px-14 pt-28 pb-0">
        <h1 className="sr-only">Aymen Loudiy — Systems &amp; Full-Stack Engineer</h1>

        <div aria-hidden="true" className="leading-[0.88] select-none">
          <motion.div
            className="font-display font-black uppercase glitch"
            data-text="AYMEN"
            style={{
              fontSize: "clamp(72px, 17vw, 210px)",
              letterSpacing: "-0.03em",
              color: "var(--fg)",
            }}
            initial={reduce ? {} : { opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            AYMEN
          </motion.div>

          <motion.div
            className="font-display font-black uppercase text-outline-mg"
            style={{
              fontSize: "clamp(72px, 17vw, 210px)",
              letterSpacing: "-0.03em",
              marginTop: "-0.04em",
              paddingLeft: "clamp(20px, 6vw, 120px)",
            }}
            initial={reduce ? {} : { opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            LOUDIY
          </motion.div>
        </div>
      </div>

      {/* ── role divider ─────────────────────────────────────────────────── */}
      <motion.div
        className="flex items-center gap-4 px-6 md:px-14 py-5"
        initial={reduce ? {} : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <div className="flex-1 h-px" style={{ background: "var(--fg)", opacity: 0.15 }} />
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] whitespace-nowrap" style={{ color: "var(--text-muted)" }}>
          SYSTEMS &amp; FULL-STACK ENGINEER
        </p>
        <div className="flex-1 h-px" style={{ background: "var(--fg)", opacity: 0.15 }} />
      </motion.div>

      {/* ── scrolling marquee ────────────────────────────────────────────── */}
      <motion.div
        className="marquee-wrap border-y py-2.5 overflow-hidden"
        style={{ borderColor: "var(--fg)", opacity: 0.12 }}
        initial={reduce ? {} : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <div className="marquee-inner gap-0">
          {[...TECH, ...TECH].map((t, i) => (
            <span key={i} className="font-mono text-xs uppercase tracking-[0.18em] flex items-center" style={{ color: "var(--text-muted)" }}>
              <span className="px-5">{t}</span>
              <span style={{ color: "var(--mg)", opacity: 0.8 }}>·</span>
            </span>
          ))}
        </div>
      </motion.div>

      {/* ── CTAs ─────────────────────────────────────────────────────────── */}
      <motion.div
        className="flex flex-wrap items-center gap-4 px-6 md:px-14 pt-10 pb-16"
        initial={reduce ? {} : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        <a
          href="#projects"
          className="inline-flex items-center gap-2 px-6 py-3 font-mono text-sm uppercase tracking-widest font-bold text-white transition-all duration-200 hover:scale-105 active:scale-95"
          style={{ background: "var(--mg)" }}
        >
          VIEW WORK <span aria-hidden="true">↓</span>
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-6 py-3 font-mono text-sm uppercase tracking-widest font-bold transition-all duration-200 hover:scale-105 active:scale-95 border"
          style={{ borderColor: "var(--fg)", color: "var(--fg)" }}
        >
          SAY HELLO <span aria-hidden="true">→</span>
        </a>

        {/* scattered small text */}
        <span
          className="ml-auto font-mono text-[10px] uppercase tracking-widest hidden md:block"
          style={{ color: "var(--text-muted)", opacity: 0.5 }}
          aria-hidden="true"
        >
          45.4215° N, 75.6972° W
        </span>
      </motion.div>

    </section>
  );
}
