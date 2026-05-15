"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";
import { fadeUp, STAGGER } from "@/lib/motion";
import Tag from "@/components/ui/Tag";

interface Props { panelIdx: number }

const CARD_GAP = 16;

export default function ProjectsPanel({ panelIdx }: Props) {
  const reduce      = useReducedMotion();
  const item        = fadeUp(reduce);
  const trackRef    = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  /* Track which card is snapped */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const card = track.firstElementChild as HTMLElement | null;
      if (!card) return;
      const cardW = card.offsetWidth + CARD_GAP;
      const snapped = Math.round(track.scrollLeft / cardW);
      setIdx(Math.max(0, Math.min(projects.length - 1, snapped)));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (target: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    if (!card) return;
    const cardW = card.offsetWidth + CARD_GAP;
    track.scrollTo({ left: target * cardW, behavior: "smooth" });
  };

  return (
    <section
      data-panel-idx={panelIdx}
      className="panel flex flex-col"
    >
      {/* Header */}
      <motion.div
        className="shrink-0 px-6 md:px-10 pt-20 pb-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={STAGGER}
      >
        <motion.div variants={item} className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted font-sans mb-2">03 / Projects</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl gradient-text inline-block">Selected work</h2>
          </div>
          {/* Counter + arrows */}
          <div className="flex items-center gap-3 pb-1">
            <button
              onClick={() => scrollTo(Math.max(0, idx - 1))}
              aria-label="Previous project"
              disabled={idx === 0}
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-muted hover:text-accent disabled:opacity-30 transition-all duration-200"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <span className="text-xs font-sans text-muted tabular-nums">
              {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
            <button
              onClick={() => scrollTo(Math.min(projects.length - 1, idx + 1))}
              aria-label="Next project"
              disabled={idx === projects.length - 1}
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-muted hover:text-accent disabled:opacity-30 transition-all duration-200"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Carousel track */}
      <div
        ref={trackRef}
        className="flex-1 flex gap-4 overflow-x-scroll no-scrollbar px-6 md:px-10 pb-10 snap-x snap-mandatory"
        style={{ scrollPaddingLeft: "24px" }}
      >
        {projects.map((p) => (
          <Link
            key={p.slug}
            data-card
            href={`/projects/${p.slug}`}
            className="snap-start shrink-0 w-[min(80vw,560px)] h-full glass rounded-glass p-7 flex flex-col justify-between group relative overflow-hidden transition-all duration-300 hover:shadow-[0_0_48px_rgba(139,92,246,0.2)]"
          >
            {/* Top accent */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "var(--accent-gradient)" }}
            />

            <div className="flex flex-col gap-2">
              <span className="text-xs font-sans font-semibold uppercase tracking-widest text-muted">Project · {p.num}</span>
              <h3 className="font-display font-semibold text-2xl text-primary leading-snug">{p.title}</h3>
              <span className="text-xs font-sans text-muted">{p.meta}</span>
            </div>

            <div className="flex flex-col gap-4 mt-6">
              <p className="font-sans text-sm text-primary leading-relaxed line-clamp-3">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech.slice(0, 4).map((t) => <Tag key={t}>{t}</Tag>)}
              </div>
              <span className="text-xs font-sans text-muted group-hover:text-accent transition-colors duration-200">
                View case study →
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="shrink-0 flex justify-center gap-1.5 pb-8" aria-hidden="true">
        {projects.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            aria-hidden="true"
            tabIndex={-1}
            className="transition-all duration-200"
            style={{
              width:      i === idx ? "20px" : "6px",
              height:     "6px",
              borderRadius: "3px",
              background: i === idx ? "var(--accent)" : "var(--text-muted)",
              opacity:    i === idx ? 1 : 0.3,
            }}
          />
        ))}
      </div>
    </section>
  );
}
