"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { projects, FEATURED_COUNT, type ProjectEntry } from "@/data/projects";
import Tag from "@/components/ui/Tag";

const SECTION: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const ITEM: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function ProjectCard({ project }: { project: ProjectEntry }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative bg-bg border border-transparent pt-8 px-8 pb-10 min-h-60 flex flex-col justify-between overflow-hidden transition-colors duration-t hover:border-accent hover:z-10 max-sm:pt-6 max-sm:px-6 max-sm:pb-8"
    >
      <div className="flex flex-col gap-2.5">
        <span className="font-mono text-11 uppercase tracking-mono text-muted">
          PROJECT · {project.num}
        </span>
        <h3 className="font-display font-bold text-22 text-primary m-0">
          {project.title}
        </h3>
        <span className="font-mono text-11 uppercase tracking-mono text-muted">
          {project.meta}
        </span>
      </div>

      <div className="relative mt-6 h-14">
        <div className="absolute inset-0 flex items-center gap-3.5 flex-wrap transition-all duration-t group-hover:opacity-0 group-hover:-translate-y-1">
          {project.tech.slice(0, 3).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <div className="absolute inset-0 flex items-start pt-0.5 font-mono text-13 text-primary opacity-0 translate-y-2 transition-all duration-t group-hover:opacity-100 group-hover:translate-y-0 pointer-events-none">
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

  return (
    <motion.section
      id="projects"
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
        <h2 className="font-display font-bold text-2xl text-primary m-0">
          Selected Projects
        </h2>
        <span className="font-mono text-11 uppercase tracking-mono-xl text-muted">/ 03</span>
      </motion.div>

      <div
        className="grid gap-px bg-border border border-border max-sm:grid-cols-1"
        style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
      >
        {visible.map((p, i) => (
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.4,
              ease: "easeOut",
              delay: i < FEATURED_COUNT ? i * 0.08 : (i - FEATURED_COUNT) * 0.06,
            }}
          >
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </div>

      {!showAll && projects.length > FEATURED_COUNT && (
        <motion.div variants={ITEM} className="flex justify-center mt-8">
          <button
            onClick={() => setShowAll(true)}
            className="font-mono text-11 uppercase tracking-mono text-muted border border-border px-6 py-2.5 hover:text-primary hover:border-accent transition-colors duration-t"
          >
            Show {projects.length - FEATURED_COUNT} more projects
          </button>
        </motion.div>
      )}
    </motion.section>
  );
}
