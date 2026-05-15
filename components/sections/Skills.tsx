"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/data/skills";

export default function Skills() {
  const reduce = useReducedMotion();

  const container = {
    hidden:  {},
    visible: { transition: { staggerChildren: 0.07 } },
  };

  const item = {
    hidden:  { opacity: 0, y: reduce ? 0 : 16, filter: reduce ? "none" : "blur(6px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)",
               transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  };

  const chip = {
    hidden:  { opacity: 0, scale: reduce ? 1 : 0.85 },
    visible: { opacity: 1, scale: 1,
               transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="skills"
      className="scroll-mt-20 max-w-section mx-auto px-6 md:px-10 py-24 md:py-32"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        variants={container}
      >
        <motion.div variants={item} className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted font-sans mb-2">
            04 / Skills
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl gradient-text inline-block">
            What I work with
          </h2>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((group) => (
            <motion.div key={group.cat} variants={item} className="glass rounded-glass p-6">
              {/* Category label with gradient underline */}
              <div className="mb-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted font-sans mb-2">
                  {group.cat}
                </p>
                <div
                  className="h-px w-12 rounded-full opacity-60"
                  style={{ background: "var(--accent-gradient)" }}
                  aria-hidden="true"
                />
              </div>

              <motion.div
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04 } } }}
                className="flex flex-wrap gap-2"
              >
                {group.items.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={chip}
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
