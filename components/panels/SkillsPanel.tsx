"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/data/skills";
import { fadeUp, STAGGER } from "@/lib/motion";

interface Props { panelIdx: number }

const chip = {
  hidden:  { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.28, ease: "easeOut" as const } },
};

export default function SkillsPanel({ panelIdx }: Props) {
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
        STACK
      </span>

      <motion.div
        className="relative z-10 w-full max-w-section px-6 md:px-10 pt-14"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={STAGGER}
      >
        <motion.div variants={item} className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted font-sans mb-2">04 / Skills</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl gradient-text inline-block">What I work with</h2>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((group) => (
            <motion.div key={group.cat} variants={item} className="glass rounded-glass p-6">
              <div className="mb-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted font-sans mb-2">{group.cat}</p>
                <div className="h-px w-10 rounded-full opacity-60" style={{ background: "var(--accent-gradient)" }} aria-hidden="true" />
              </div>
              <motion.div
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04 } } }}
                className="flex flex-wrap gap-2"
              >
                {group.items.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={reduce ? {} : chip}
                    whileHover={reduce ? {} : { scale: 1.06, y: -2 }}
                    className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-sans font-medium glass text-muted hover:text-primary cursor-default select-none transition-colors duration-200 hover:shadow-[0_0_14px_rgba(139,92,246,0.25)]"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
