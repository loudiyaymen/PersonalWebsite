"use client";

import { motion, type Variants } from "framer-motion";
import { skills } from "@/data/skills";

const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Skills() {
  return (
    <motion.section
      id="skills"
      variants={FADE_UP}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className="max-w-section mx-auto px-10 py-30 border-t border-border max-sm:px-5 max-sm:py-20"
    >
      {/* Section header */}
      <div className="flex items-baseline justify-between border-b border-border pb-4 mb-12">
        <h2 className="font-sans font-bold text-2xl tracking-subheading text-primary m-0">
          Skills
        </h2>
        <span className="font-mono text-11 uppercase tracking-mono-xl text-muted">/ 04</span>
      </div>

      {/* Skill rows */}
      <div>
        {skills.map((group, i) => (
          <div
            key={group.cat}
            className={[
              "grid gap-8 py-5 border-t border-border items-baseline",
              "max-sm:grid-cols-1 max-sm:gap-2",
              i === skills.length - 1 ? "border-b" : "",
            ].join(" ")}
            style={{ gridTemplateColumns: "160px 1fr" }}
          >
            <span className="font-mono text-11 uppercase tracking-mono-lg text-muted">
              {group.cat}
            </span>
            <div className="flex flex-wrap gap-x-5 gap-y-2.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="font-mono text-xs uppercase tracking-mono text-primary transition-colors duration-t hover:text-accent cursor-default select-none"
                >
                  <span className="text-muted" aria-hidden="true">[ </span>
                  {item}
                  <span className="text-muted" aria-hidden="true"> ]</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
