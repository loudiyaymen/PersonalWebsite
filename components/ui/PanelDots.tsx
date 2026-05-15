"use client";

import { motion } from "framer-motion";

interface Props {
  active: number;
  total: number;
  labels: string[];
  onDotClick: (idx: number) => void;
}

export default function PanelDots({ active, total, labels, onDotClick }: Props) {
  return (
    <nav
      aria-label="Page sections"
      className="fixed right-5 md:right-8 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3"
    >
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          onClick={() => onDotClick(i)}
          aria-label={`Go to ${labels[i]}`}
          aria-current={i === active ? "true" : undefined}
          title={labels[i]}
          className="group relative flex items-center justify-center w-5 h-5"
        >
          <motion.span
            className="block rounded-full"
            animate={{
              width:   i === active ? 8 : 5,
              height:  i === active ? 8 : 5,
              opacity: i === active ? 1 : 0.35,
            }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{ background: i === active ? "var(--accent)" : "var(--text-muted)" }}
          />
          <span className="absolute right-7 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 text-[11px] font-sans text-muted whitespace-nowrap glass px-2 py-0.5 rounded-full">
            {labels[i]}
          </span>
        </button>
      ))}
    </nav>
  );
}
