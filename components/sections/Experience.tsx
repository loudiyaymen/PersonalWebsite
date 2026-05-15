"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { experience, type ExperienceEntry } from "@/data/experience";
import Tag from "@/components/ui/Tag";
import GlowCard from "@/components/ui/GlowCard";

function ExperienceRow({
  entry,
  isOpen,
  onToggle,
}: {
  entry: ExperienceEntry;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const reduce = useReducedMotion();

  return (
    <GlowCard className={`transition-all duration-300 ${isOpen ? "shadow-[0_0_40px_rgba(139,92,246,0.12)]" : ""}`}>
      <button
        className="w-full text-left p-6 md:p-7"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-display font-semibold text-base text-primary">
                {entry.company}
              </span>
              <span className="text-xs font-sans font-medium text-muted glass px-2.5 py-0.5 rounded-full">
                {entry.date}
              </span>
            </div>
            <span className="text-sm font-sans text-muted">{entry.role}</span>
            <span className="text-xs font-sans text-muted/70">{entry.location}</span>
          </div>

          <motion.span
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className={`text-lg shrink-0 mt-0.5 transition-colors duration-200 ${isOpen ? "text-accent" : "text-muted"}`}
          >
            +
          </motion.span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1,
                       transition: { height: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                                     opacity: { duration: 0.25, delay: 0.1 } } }}
            exit={{    height: 0,    opacity: 0,
                       transition: { height: { duration: 0.28, ease: "easeIn" },
                                     opacity: { duration: 0.15 } } }}
            className="overflow-hidden"
          >
            <div className="px-6 md:px-7 pb-7 pt-1">
              {/* Gradient divider */}
              <div
                className="h-px mb-5 opacity-40"
                style={{ background: "var(--accent-gradient)" }}
                aria-hidden="true"
              />

              {entry.bullets.length > 0 && (
                <ul className="flex flex-col gap-2.5 mb-5">
                  {entry.bullets.map((b, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: reduce ? 0 : -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className="relative pl-5 text-sm font-sans text-primary leading-relaxed"
                    >
                      <span
                        className="absolute left-0 top-[0.4em] w-2 h-2 rounded-full shrink-0"
                        style={{ background: "var(--accent-gradient)" }}
                        aria-hidden="true"
                      />
                      {b}
                    </motion.li>
                  ))}
                </ul>
              )}

              {entry.tech.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {entry.tech.map((t) => <Tag key={t}>{t}</Tag>)}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlowCard>
  );
}

export default function Experience() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const toggle = (i: number) => setOpenIdx((prev) => (prev === i ? null : i));
  const reduce = useReducedMotion();

  const item = {
    hidden:  { opacity: 0, y: reduce ? 0 : 20, filter: reduce ? "none" : "blur(6px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)",
               transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="experience"
      className="scroll-mt-20 max-w-section mx-auto px-6 md:px-10 py-24 md:py-32"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div variants={item} className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted font-sans mb-2">
            02 / Experience
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl gradient-text inline-block">
            Where I&apos;ve worked
          </h2>
        </motion.div>

        <div className="flex flex-col gap-4">
          {experience.map((entry, i) => (
            <motion.div key={i} variants={item}>
              <ExperienceRow
                entry={entry}
                isOpen={openIdx === i}
                onToggle={() => toggle(i)}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
