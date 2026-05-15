"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, STAGGER } from "@/lib/motion";

const PARAGRAPHS = [
  "I build the parts of software no one names a product after: the job queues, the file processors, the pipelines that have to stay correct at 3am when no one's watching.",
  "My background spans full-stack product work and lower-level systems. I've shipped production React Native apps with real-time emergency dispatch, written Rust tooling for payroll processing at scale, and designed geospatial backends that route people across multi-floor buildings in under 50ms.",
  "I work mostly in Rust, TypeScript, and Go. I reach for Rust when correctness is non-negotiable. TypeScript for the interface layer. Go when I want something fast to write and faster to run.",
  "I care about precision over performance theater. Most software isn't slow because of bad algorithms — it's slow because of unclear contracts between layers and work that never needed to happen.",
];

interface Props { panelIdx: number }

export default function AboutPanel({ panelIdx }: Props) {
  const reduce = useReducedMotion();
  const item   = fadeUp(reduce);

  return (
    <section
      data-panel-idx={panelIdx}
      className="panel flex items-center justify-center overflow-hidden"
    >
      {/* Watermark */}
      <span
        aria-hidden="true"
        className="watermark absolute select-none"
        style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
      >
        ABOUT
      </span>

      <motion.div
        className="relative z-10 w-full max-w-[720px] px-6 md:px-10 pt-14"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={STAGGER}
      >
        <motion.div variants={item} className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted font-sans mb-2">01 / About</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl gradient-text inline-block">Who I am</h2>
        </motion.div>

        <motion.div variants={item} className="glass rounded-glass p-8 md:p-10 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute left-0 top-8 bottom-8 w-[3px] rounded-full"
            style={{ background: "var(--accent-gradient)" }}
          />
          <div className="pl-6 flex flex-col gap-4">
            {PARAGRAPHS.map((p, i) => (
              <p key={i} className="font-sans text-[15px] leading-relaxed text-primary">{p}</p>
            ))}
            <p className="font-sans text-sm text-muted mt-1">Based in Ottawa.&ensp;Open to remote.</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
