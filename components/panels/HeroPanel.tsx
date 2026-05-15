"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, STAGGER } from "@/lib/motion";

interface Props {
  panelIdx: number;
  onNavigate: (idx: number) => void;
}

export default function HeroPanel({ panelIdx, onNavigate }: Props) {
  const reduce = useReducedMotion();
  const item   = fadeUp(reduce);

  return (
    <section
      data-panel-idx={panelIdx}
      className="panel flex flex-col items-center justify-center"
    >
      {/* Atmospheric orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="orb-a absolute rounded-full"
          style={{ width: "clamp(320px,55vw,720px)", height: "clamp(320px,55vw,720px)", top: "-15%", left: "-10%", background: "var(--orb-violet)", filter: "blur(80px)" }}
        />
        <div
          className="orb-b absolute rounded-full"
          style={{ width: "clamp(260px,42vw,600px)", height: "clamp(260px,42vw,600px)", bottom: "-10%", right: "-8%", background: "var(--orb-cyan)", filter: "blur(80px)" }}
        />
        <div
          className="orb-c absolute rounded-full"
          style={{ width: "clamp(200px,30vw,440px)", height: "clamp(200px,30vw,440px)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", background: "var(--orb-pink)", filter: "blur(100px)" }}
        />
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center text-center gap-5 px-6 max-w-[900px] pt-14"
        initial="hidden"
        animate="visible"
        variants={STAGGER}
      >
        {/* Status pill */}
        <motion.div variants={item}>
          <span className="glass inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-sans font-medium text-muted">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available · Q3 2026
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1 variants={item} className="font-display font-bold text-hero gradient-text leading-none">
          Aymen Loudiy
        </motion.h1>

        {/* Role */}
        <motion.p variants={item} className="font-sans text-lg md:text-xl text-muted">
          Systems &amp; Full-Stack Engineer
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => onNavigate(2)}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-sans font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105 active:scale-95"
            style={{ background: "var(--accent-gradient)" }}
          >
            View Work
          </button>
          <button
            onClick={() => onNavigate(5)}
            className="glass inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-sans font-medium text-muted hover:text-primary transition-all duration-300"
          >
            Get in Touch
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      {!reduce && (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          aria-hidden="true"
        >
          <motion.div
            className="w-5 h-8 rounded-full border border-muted/40 flex items-start justify-center pt-1.5"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <div className="w-0.5 h-2 rounded-full bg-muted/60" />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
