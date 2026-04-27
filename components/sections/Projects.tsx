"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { projects, type ProjectEntry } from "@/data/projects";
import Tag from "@/components/ui/Tag";
import ProjectModal from "@/components/ui/ProjectModal";

const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function ProjectCard({
  project,
  onClick,
}: {
  project: ProjectEntry;
  onClick: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === "Enter") onClick(); }}
      className="group relative bg-bg border border-transparent p-8 min-h-60 flex flex-col justify-between overflow-hidden cursor-pointer transition-colors duration-t hover:border-accent hover:z-10 max-sm:p-6"
    >
      {/* Top */}
      <div className="flex flex-col gap-2.5">
        <span className="font-mono text-11 uppercase tracking-mono text-muted">
          PROJECT · {project.num}
        </span>
        <h3 className="font-sans font-bold text-22 tracking-subheading text-primary m-0">
          {project.title}
        </h3>
        <span className="font-mono text-11 uppercase tracking-mono text-muted">
          {project.meta}
        </span>
      </div>

      {/* Bottom — tags at rest, description on hover */}
      <div className="relative mt-6 h-[18px]">
        {/* Tags — hide on hover */}
        <div className="absolute inset-0 flex items-center gap-3.5 flex-wrap transition-all duration-t group-hover:opacity-0 group-hover:-translate-y-1">
          {project.tech.slice(0, 3).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        {/* Description — reveal on hover */}
        <div className="absolute inset-0 flex items-center font-sans text-13 text-primary opacity-0 translate-y-2 transition-all duration-t group-hover:opacity-100 group-hover:translate-y-0 pointer-events-none">
          {project.desc}&nbsp;
          <span className="text-accent" aria-hidden="true">→</span>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState<ProjectEntry | null>(null);

  return (
    <>
      <motion.section
        id="projects"
        variants={FADE_UP}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        className="max-w-section mx-auto px-10 py-30 border-t border-border max-sm:px-5 max-sm:py-20"
      >
        {/* Section header */}
        <div className="flex items-baseline justify-between border-b border-border pb-4 mb-12">
          <h2 className="font-sans font-bold text-2xl tracking-subheading text-primary m-0">
            Selected Projects
          </h2>
          <span className="font-mono text-11 uppercase tracking-mono-xl text-muted">/ 03</span>
        </div>

        {/* Card grid */}
        <div
          className="grid gap-px bg-border border border-border max-sm:grid-cols-1"
          style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
        >
          {projects.map((p) => (
            <ProjectCard
              key={p.num}
              project={p}
              onClick={() => setActive(p)}
            />
          ))}
        </div>
      </motion.section>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </>
  );
}
