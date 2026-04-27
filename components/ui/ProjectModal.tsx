"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type ProjectEntry } from "@/data/projects";
import Tag from "@/components/ui/Tag";

interface ProjectModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  // ESC to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Lock body scroll while open
  useEffect(() => {
    if (project) document.body.style.overflow = "hidden";
    else         document.body.style.overflow = "";
    return ()  => { document.body.style.overflow = ""; };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-10 max-sm:p-5"
          style={{ background: "rgba(14,14,14,0.92)" }}
          onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
          aria-modal="true"
          role="dialog"
          aria-label={project.title}
        >
          <motion.div
            key="modal-panel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="relative bg-bg border border-border w-full max-w-[720px] max-h-[85vh] overflow-y-auto p-10 max-sm:p-6"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-[18px] right-[22px] font-mono text-11 uppercase tracking-mono text-muted hover:text-accent transition-colors duration-t"
            >
              [ ESC ] CLOSE
            </button>

            {/* Meta */}
            <p className="font-mono text-11 uppercase tracking-mono text-muted m-0">
              PROJECT · {project.num}
            </p>
            <h3 className="font-sans font-black text-4xl tracking-heading text-primary mt-3 mb-1.5 m-0">
              {project.title}
            </h3>
            <p className="font-mono text-11 uppercase tracking-mono-lg text-muted mb-6 m-0">
              {project.meta}
            </p>

            <hr className="h-px bg-border border-0 my-6" />

            {/* Body */}
            <div className="flex flex-col gap-3.5">
              {project.body.map((para, i) => (
                <p key={i} className="font-sans text-15 text-primary m-0">
                  {para}
                </p>
              ))}
            </div>

            <hr className="h-px bg-border border-0 my-6" />

            {/* Tech */}
            <p className="font-mono text-11 uppercase tracking-mono-lg text-muted mb-3 m-0">
              Tech
            </p>
            <div className="flex flex-wrap gap-x-3.5 gap-y-2">
              {project.tech.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>

            {/* Links */}
            {project.links.length > 0 && (
              <>
                <hr className="h-px bg-border border-0 my-6" />
                <p className="font-mono text-11 uppercase tracking-mono-lg text-muted mb-3 m-0">
                  Links
                </p>
                <div className="flex flex-wrap gap-3">
                  {project.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-mono text-primary border border-border px-3.5 py-2.5 transition-colors duration-t hover:border-accent hover:text-accent"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
