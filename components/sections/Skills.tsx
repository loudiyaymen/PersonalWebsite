"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, type Variants } from "framer-motion";
import { skills, skillLinks } from "@/data/skills";

interface Line { x1: number; y1: number; x2: number; y2: number }

const SECTION: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const ITEM: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const skillEls     = useRef<Map<string, HTMLElement>>(new Map());
  const [lines,  setLines]  = useState<Line[]>([]);
  const [dimmed, setDimmed] = useState<Set<string>>(new Set());
  const [svgW,   setSvgW]   = useState(0);
  const [svgH,   setSvgH]   = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new ResizeObserver(() => {
      setSvgW(el.offsetWidth);
      setSvgH(el.offsetHeight);
      setLines([]);
      setDimmed(new Set());
    });
    obs.observe(el);
    setSvgW(el.offsetWidth);
    setSvgH(el.offsetHeight);
    return () => obs.disconnect();
  }, []);

  const onEnter = useCallback((name: string) => {
    const container = containerRef.current;
    if (!container) return;

    const related = skillLinks[name] ?? [];
    if (!related.length) { setLines([]); setDimmed(new Set()); return; }

    const cr  = container.getBoundingClientRect();
    const src = skillEls.current.get(name);
    if (!src) return;

    const sr = src.getBoundingClientRect();
    const fx = sr.left - cr.left + sr.width  / 2;
    const fy = sr.top  - cr.top  + sr.height / 2;

    const next: Line[] = [];
    related.forEach((target) => {
      const el = skillEls.current.get(target);
      if (!el) return;
      const tr = el.getBoundingClientRect();
      next.push({
        x1: fx,                               y1: fy,
        x2: tr.left - cr.left + tr.width / 2, y2: tr.top - cr.top + tr.height / 2,
      });
    });
    setLines(next);

    const all  = skills.flatMap((g) => g.items);
    const keep = new Set([name, ...related]);
    setDimmed(new Set(all.filter((s) => !keep.has(s))));
  }, []);

  const onLeave = useCallback(() => {
    setLines([]);
    setDimmed(new Set());
  }, []);

  return (
    <motion.section
      id="skills"
      variants={SECTION}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      className="scroll-mt-20 max-w-section mx-auto px-10 py-30 border-t border-border max-sm:px-5 max-sm:py-20"
    >
      {/* Section header */}
      <motion.div
        variants={ITEM}
        className="flex items-baseline justify-between border-b border-border pb-4 mb-12 pt-6"
      >
        <h2 className="font-sans font-bold text-2xl tracking-subheading text-primary m-0">
          Skills
        </h2>
        <span className="font-mono text-11 uppercase tracking-mono-xl text-muted">/ 04</span>
      </motion.div>

      {/* Container holds SVG overlay + rows */}
      <div ref={containerRef} className="relative">
        {/* SVG connection lines */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-10 overflow-visible"
          width={svgW}
          height={svgH}
          viewBox={`0 0 ${svgW} ${svgH}`}
        >
          {lines.map((l, i) => (
            <line
              key={i}
              x1={l.x1} y1={l.y1}
              x2={l.x2} y2={l.y2}
              strokeWidth={1}
              strokeDasharray="2 4"
              opacity={0.3}
              style={{ stroke: "var(--accent)" }}
            />
          ))}
        </svg>

        {/* Skill rows */}
        {skills.map((group, i) => (
          <motion.div
            key={group.cat}
            variants={ITEM}
            className={[
              "grid gap-8 py-5 border-t border-border items-baseline max-sm:grid-cols-1 max-sm:gap-2",
              i === skills.length - 1 ? "border-b" : "",
            ].join(" ")}
            style={{ gridTemplateColumns: "160px 1fr" }}
          >
            <span className="font-mono text-11 uppercase tracking-mono-lg text-muted">
              {group.cat}
            </span>

            <div className="flex flex-wrap gap-x-5 gap-y-2.5 relative z-20">
              {group.items.map((item) => {
                const isDimmed = dimmed.has(item);
                return (
                  <span
                    key={item}
                    ref={(el) => { if (el) skillEls.current.set(item, el); }}
                    onMouseEnter={() => onEnter(item)}
                    onMouseLeave={onLeave}
                    className={[
                      "font-mono text-xs uppercase tracking-mono cursor-default transition-colors duration-t select-none",
                      isDimmed ? "text-border" : "text-primary hover:text-accent",
                    ].join(" ")}
                  >
                    <span className={isDimmed ? "text-border" : "text-muted"} aria-hidden="true">
                      {"[ "}
                    </span>
                    {item}
                    <span className={isDimmed ? "text-border" : "text-muted"} aria-hidden="true">
                      {" ]"}
                    </span>
                  </span>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
