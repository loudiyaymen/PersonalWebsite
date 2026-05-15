"use client";

import { motion, useReducedMotion } from "framer-motion";

const MANIFESTO = [
  { big: "BUILD", rest: " the parts of software no one names a product after — the job queues, the file processors, the pipelines that have to stay correct at 3am." },
  { big: "SHIP.", rest: " Production React Native apps with real-time emergency dispatch. Rust tooling for payroll processing at scale. Geospatial backends routing people across floors in under 50ms." },
  { big: "RUST", rest: " when correctness is non-negotiable. TypeScript for the interface layer. Go when I want something fast to write and faster to run." },
  { big: "CARE", rest: " about precision over performance theater. Most software isn't slow because of bad algorithms — it's slow because of unclear contracts between layers." },
];

export default function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="relative py-32 md:py-40 overflow-hidden">

      {/* rotated label — stuck to the left */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 font-display font-black uppercase text-[11vw] select-none pointer-events-none"
        style={{
          color: "var(--mg)",
          opacity: 0.06,
          writingMode: "vertical-rl",
          transform: "translateY(-50%) rotate(180deg)",
          left: "2%",
        }}
      >
        ABOUT
      </div>

      <div className="max-w-[820px] mx-auto px-6 md:px-12">
        {/* section label */}
        <motion.p
          className="font-mono text-[11px] uppercase tracking-[0.25em] mb-8"
          style={{ color: "var(--mg)" }}
          initial={reduce ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          01 / WHO I AM
        </motion.p>

        <div className="flex flex-col gap-8">
          {MANIFESTO.map(({ big, rest }, i) => (
            <motion.p
              key={i}
              className="font-sans text-lg md:text-xl leading-relaxed"
              style={{ color: "var(--text-primary)" }}
              initial={reduce ? {} : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                className="font-display font-black text-3xl md:text-4xl mr-2 align-baseline leading-none"
                style={{ color: "var(--mg)" }}
              >
                {big}
              </span>
              {rest}
            </motion.p>
          ))}
        </div>

        <motion.div
          className="mt-12 flex items-center gap-4"
          initial={reduce ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <span className="font-mono text-sm uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
            Ottawa, CA
          </span>
          <span style={{ color: "var(--mg)" }}>·</span>
          <span className="font-mono text-sm uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
            Open to remote
          </span>
        </motion.div>
      </div>
    </section>
  );
}
