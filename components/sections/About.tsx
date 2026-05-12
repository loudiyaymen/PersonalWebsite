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
            I build the parts of software no one names a product after: the job
            queues, the file processors, the pipelines that have to stay correct
            at 3am when no one&rsquo;s watching. Not because it&rsquo;s
            glamorous, but because it&rsquo;s where correctness actually matters.
          </p>
          <p className="mt-5 m-0">
            My background spans full-stack product work and lower-level systems.
            I&rsquo;ve shipped production React Native apps with real-time
            emergency dispatch, written Rust tooling for payroll processing at
            scale, and designed geospatial backends that route people across
            multi-floor buildings in under 50ms. The common thread is caring
            about what happens at the edges: when data is malformed, when the
            network drops, when someone actually needs the thing to work.
          </p>
          <p className="mt-5 m-0">
            I work mostly in Rust, TypeScript, and Go. I reach for Rust when
            correctness is non-negotiable: memory safety without a GC,
            zero-cost abstractions, and a type system that makes illegal states
            unrepresentable. TypeScript for the interface layer. Go when I want
            something fast to write and faster to run.
          </p>
          <p className="mt-5 m-0">
            I care about precision over performance theater. Most software
            isn&rsquo;t slow because of bad algorithms. It&rsquo;s slow because
            of unclear contracts between layers, avoidable allocations, and work
            that never needed to happen. I&rsquo;d rather spend an hour
            understanding a system than a day optimizing the wrong thing.
          </p>
          <p className="mt-5 m-0 text-muted">
            Based in Ottawa.&ensp;Open to remote.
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
