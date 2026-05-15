"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { projects, FEATURED_COUNT, type ProjectEntry } from "@/data/projects";
import Tag from "@/components/ui/Tag";

function ProjectCard({ project }: { project: ProjectEntry }) {
  const ref                   = useRef<HTMLAnchorElement>(null);
  const [pos, setPos]         = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      ref={ref}
      href={`/projects/${project.slug}`}
      className="group relative glass rounded-glass overflow-hidden flex flex-col justify-between p-7 min-h-[260px] transition-all duration-300 hover:scale-[1.015] hover:shadow-[0_0_40px_rgba(139,92,246,0.18)]"
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (rect) setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Cursor glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-glass"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, rgba(139,92,246,0.12), transparent 70%)`,
        }}
      />

      {/* Gradient top accent strip */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "var(--accent-gradient)" }}
      />

      <div className="relative z-10 flex flex-col gap-2">
        <span className="text-xs font-sans font-semibold uppercase tracking-widest text-muted">
          Project · {project.num}
        </span>
        <h3 className="font-display font-semibold text-xl text-primary leading-snug">
          {project.title}
        </h3>
        <span className="text-xs font-sans text-muted">{project.meta}</span>
      </div>

      {/* Bottom: tags at rest, description on hover */}
      <div className="relative z-10 mt-6 h-14">
        <div
          className="absolute inset-0 flex items-center flex-wrap gap-2 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-y-1"
        >
          {project.tech.slice(0, 3).map((t) => <Tag key={t}>{t}</Tag>)}
        </div>
        <div
          className="absolute inset-0 flex items-start pt-0.5 text-sm font-sans text-primary opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 pointer-events-none"
        >
          <span>
            {project.desc}&nbsp;
            <span className="text-accent" aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.slice(0, FEATURED_COUNT);
  const reduce = useReducedMotion();

  const item = {
    hidden:  { opacity: 0, y: reduce ? 0 : 24, filter: reduce ? "none" : "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)",
               transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 max-w-section mx-auto px-6 md:px-10 py-24 md:py-32"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.div variants={item} className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted font-sans mb-2">
            03 / Projects
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl gradient-text inline-block">
            Selected work
          </h2>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {visible.map((p) => (
            <motion.div key={p.slug} variants={item}>
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </div>

        {!showAll && projects.length > FEATURED_COUNT && (
          <motion.div variants={item} className="flex justify-center mt-8">
            <button
              onClick={() => setShowAll(true)}
              className="glass px-6 py-3 rounded-full text-sm font-sans font-medium text-muted hover:text-primary transition-all duration-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]"
            >
              Show {projects.length - FEATURED_COUNT} more projects
            </button>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
