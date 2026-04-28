"use client";

import { motion, type Variants } from "framer-motion";

const SECTION: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const ITEM: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function About() {
  return (
    <motion.section
      id="about"
      variants={SECTION}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="scroll-mt-20 max-w-section mx-auto px-10 py-30 border-t border-border max-sm:px-5 max-sm:py-20"
    >
      {/* Section header */}
      <motion.div
        variants={ITEM}
        className="flex items-baseline justify-between border-b border-border pb-4 mb-12 pt-6"
      >
        <h2 className="font-sans font-bold text-2xl tracking-subheading text-primary m-0">
          About
        </h2>
        <span className="font-mono text-11 uppercase tracking-mono-xl text-muted">
          / 01
        </span>
      </motion.div>

      {/* Content — text column + vertical rule */}
      <motion.div
        variants={ITEM}
        className="grid gap-16 max-sm:grid-cols-1 max-sm:gap-8"
        style={{ gridTemplateColumns: "minmax(0,800px) 1fr" }}
      >
        <div className="font-sans text-22 leading-normal text-primary max-sm:text-lg my-10">
          <p className="m-0">
            I build the unglamorous parts of software: the schedulers, the
            queues, the things that have to keep working when no one&rsquo;s
            looking.
          </p>
          <p className="mt-5 m-0">
            Most of my time is spent in Rust and TypeScript, on systems where
            correctness compounds.
          </p>
          <p className="mt-5 m-0">
            I care about precision over performance theater, and tools that
            respect the people using them.
          </p>
        </div>

        {/* Vertical rule with accent end-caps */}
        <div
          aria-hidden="true"
          className="relative w-px min-h-full bg-border self-stretch max-sm:hidden"
        >
          <span className="absolute -left-[3px] top-0 w-[7px] h-px bg-accent" />
          <span className="absolute -left-[3px] bottom-0 w-[7px] h-px bg-accent" />
        </div>
      </motion.div>
    </motion.section>
  );
}
