"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experience } from "@/data/experience";
import { fadeUp, STAGGER } from "@/lib/motion";
import Tag from "@/components/ui/Tag";

interface Props { panelIdx: number }

export default function ExperiencePanel({ panelIdx }: Props) {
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
        EXP
      </span>

      <motion.div
        className="relative z-10 w-full max-w-[720px] px-6 md:px-10 pt-14 flex flex-col h-full"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={STAGGER}
      >
        <motion.div variants={item} className="mb-8 shrink-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted font-sans mb-2">02 / Experience</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl gradient-text inline-block">Where I&apos;ve worked</h2>
        </motion.div>

        {/* Timeline */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          <div className="relative pl-8">
            {/* Animated vertical line */}
            <motion.div
              className="absolute left-3 top-2 bottom-2 w-[2px] rounded-full"
              style={{ background: "var(--accent-gradient)" }}
              initial={{ scaleY: 0, transformOrigin: "top" }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
            />

            <div className="flex flex-col gap-8 pb-8">
              {experience.map((entry, i) => (
                <motion.div
                  key={i}
                  variants={item}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <span
                    aria-hidden="true"
                    className="timeline-dot absolute -left-[22px] top-1.5"
                  />

                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display font-semibold text-base text-primary">{entry.company}</span>
                      <span className="text-xs font-sans font-medium text-muted glass px-2.5 py-0.5 rounded-full">{entry.date}</span>
                    </div>
                    <span className="text-sm font-sans text-muted">{entry.role} · {entry.location}</span>

                    {entry.bullets.length > 0 && (
                      <p className="text-sm font-sans text-primary/80 leading-relaxed mt-1 line-clamp-2">
                        {entry.bullets[0]}
                      </p>
                    )}

                    {entry.tech.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {entry.tech.slice(0, 5).map((t) => <Tag key={t}>{t}</Tag>)}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
