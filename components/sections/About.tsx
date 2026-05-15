"use client";

import { motion, useReducedMotion } from "framer-motion";
import GlowCard from "@/components/ui/GlowCard";

const PARAGRAPHS = [
  "I build the parts of software no one names a product after: the job queues, the file processors, the pipelines that have to stay correct at 3am when no one's watching. Not because it's glamorous, but because it's where correctness actually matters.",
  "My background spans full-stack product work and lower-level systems. I've shipped production React Native apps with real-time emergency dispatch, written Rust tooling for payroll processing at scale, and designed geospatial backends that route people across multi-floor buildings in under 50ms.",
  "I work mostly in Rust, TypeScript, and Go. I reach for Rust when correctness is non-negotiable. TypeScript for the interface layer. Go when I want something fast to write and faster to run.",
  "I care about precision over performance theater. Most software isn't slow because of bad algorithms — it's slow because of unclear contracts between layers and work that never needed to happen.",
];

export default function About() {
  const reduce = useReducedMotion();

  const item = {
    hidden:  { opacity: 0, y: reduce ? 0 : 20, filter: reduce ? "none" : "blur(6px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)",
               transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="about"
      className="scroll-mt-20 max-w-section mx-auto px-6 md:px-10 py-24 md:py-32"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        transition={{ staggerChildren: 0.1 }}
        variants={{ hidden: {}, visible: {} }}
      >
        {/* Header */}
        <motion.div variants={item} className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted font-sans mb-2">
            01 / About
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl gradient-text inline-block">
            Who I am
          </h2>
        </motion.div>

        {/* Glass card */}
        <motion.div variants={item}>
          <GlowCard className="p-8 md:p-10 max-w-[720px]">
            {/* Gradient left accent */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-8 bottom-8 w-[3px] rounded-full"
              style={{ background: "var(--accent-gradient)" }}
            />
            <div className="pl-6 flex flex-col gap-5">
              {PARAGRAPHS.map((p, i) => (
                <p key={i} className="font-sans text-[15px] leading-relaxed text-primary">
                  {p}
                </p>
              ))}
              <p className="font-sans text-sm text-muted mt-1">
                Based in Ottawa.&ensp;Open to remote.
              </p>
            </div>
          </GlowCard>
        </motion.div>
      </motion.div>
    </section>
  );
}
