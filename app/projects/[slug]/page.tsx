import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import TechBadge from "@/components/ui/TechBadge";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return { title: `${project.title} — Aymen Loudiy`, description: project.desc };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen pt-16">
      {/* Subtle top orb */}
      <div
        aria-hidden="true"
        className="fixed top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "var(--orb-violet)",
          filter: "blur(120px)",
          transform: "translate(30%, -30%)",
        }}
      />

      <section className="relative z-10 max-w-section mx-auto px-6 md:px-10 pt-16 pb-24">
        {/* Back + number */}
        <div className="flex items-center justify-between mb-12">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-sans text-muted hover:text-primary transition-colors duration-200"
          >
            ← Back
          </Link>
          <span className="text-xs font-sans text-muted glass px-3 py-1.5 rounded-full">
            Project · {project.num}
          </span>
        </div>

        {/* Title block */}
        <div className="mb-10">
          <h1 className="font-display font-bold text-4xl md:text-5xl gradient-text inline-block mb-3 leading-tight">
            {project.title}
          </h1>
          <div className="flex items-center gap-5 flex-wrap mt-3">
            <span className="text-sm font-sans text-muted">{project.meta}</span>
            {project.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-sans font-medium text-accent hover:text-primary transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        {/* Glass content card */}
        <div className="glass rounded-glass p-8 md:p-10 max-w-[800px]">
          {/* Gradient top strip */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[2px] rounded-t-glass"
            style={{ background: "var(--accent-gradient)" }}
          />

          <ul className="flex flex-col gap-4 mb-10">
            {project.body.map((b, i) => (
              <li key={i} className="relative pl-6 text-[15px] font-sans text-primary leading-relaxed">
                <span
                  className="absolute left-0 top-[0.5em] w-2 h-2 rounded-full shrink-0"
                  style={{ background: "var(--accent-gradient)" }}
                  aria-hidden="true"
                />
                {b}
              </li>
            ))}
          </ul>

          <div
            className="h-px mb-7 opacity-30"
            style={{ background: "var(--accent-gradient)" }}
            aria-hidden="true"
          />

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted font-sans mb-4">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <TechBadge key={t} tech={t} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
