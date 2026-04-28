"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { experience, type ExperienceEntry } from "@/data/experience";
import Tag from "@/components/ui/Tag";

const SECTION: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const ITEM: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const BODY: Variants = {
  hidden: { opacity: 0, height: 0 },
  visible: { opacity: 1, height: "auto", transition: { duration: 0.18, ease: "easeOut" } },
  exit:   { opacity: 0, height: 0,       transition: { duration: 0.14, ease: "easeIn"  } },
};

function ExperienceRow({
  entry,
  isOpen,
  onToggle,
}: {
  entry: ExperienceEntry;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-border">
      <button
        className="grid w-full text-left py-5 gap-6 items-start transition-colors duration-t hover:text-primary group
                   [grid-template-columns:100px_1fr_auto_14px]
                   max-md:[grid-template-columns:1fr_14px] max-md:gap-3"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        {/* Date */}
        <span className="font-mono text-11 uppercase tracking-mono text-muted pt-1 max-md:hidden">
          {entry.date}
        </span>

        {/* Company + Role stacked */}
        <div className="flex flex-col gap-1">
          <span
            className={[
              "font-sans font-bold text-lg transition-colors duration-t",
              isOpen ? "text-accent" : "text-primary group-hover:text-accent",
            ].join(" ")}
          >
            {entry.company}
          </span>
          <span className="font-mono text-11 uppercase tracking-mono text-muted">
            {entry.role}
          </span>
          {/* Date visible only on mobile, shown below role */}
          <span className="md:hidden font-mono text-11 uppercase tracking-mono text-muted mt-0.5">
            {entry.date}
          </span>
        </div>

        {/* Location */}
        <span className="font-mono text-11 uppercase tracking-mono text-muted pt-1 max-md:hidden">
          {entry.location}
        </span>

        {/* Caret */}
        <span
          aria-hidden="true"
          className={[
            "font-mono text-xs text-muted text-center transition-all duration-t self-start mt-1",
            isOpen ? "rotate-45 text-accent" : "",
          ].join(" ")}
        >
          +
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="body"
            variants={BODY}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="overflow-hidden"
          >
            <div className="pb-7 pl-[124px] grid gap-5 max-md:pl-0">
              {entry.bullets.length > 0 && (
                <ul className="m-0 p-0 list-none flex flex-col gap-1.5">
                  {entry.bullets.map((b, i) => (
                    <li key={i} className="relative pl-[18px] text-15 text-primary leading-relaxed">
                      <span className="absolute left-0 text-muted select-none" aria-hidden="true">/</span>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {entry.tech.length > 0 && (
                <div className="flex flex-wrap gap-x-3.5 gap-y-2">
                  {entry.tech.map((t) => <Tag key={t}>{t}</Tag>)}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Experience() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const toggle = (i: number) => setOpenIdx((prev) => (prev === i ? null : i));

  return (
    <motion.section
      id="experience"
      variants={SECTION}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      className="scroll-mt-20 max-w-section mx-auto px-10 py-30 border-t border-border max-sm:px-5 max-sm:py-20"
    >
      <motion.div
        variants={ITEM}
        className="flex items-baseline justify-between border-b border-border pb-4 mb-12 pt-6"
      >
        <h2 className="font-sans font-bold text-2xl tracking-subheading text-primary m-0">
          Experience
        </h2>
        <span className="font-mono text-11 uppercase tracking-mono-xl text-muted">/ 02</span>
      </motion.div>

      <div className="border-t border-border">
        {experience.map((entry, i) => (
          <motion.div key={i} variants={ITEM}>
            <ExperienceRow
              entry={entry}
              isOpen={openIdx === i}
              onToggle={() => toggle(i)}
            />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
