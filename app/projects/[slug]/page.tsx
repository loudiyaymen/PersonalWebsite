import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import { TECH_ICONS } from "@/data/tech-icons";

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
  return {
    title: `${project.title} — Aymen Loudiy`,
    description: project.desc,
  };
}

function TechBadge({ tech }: { tech: string }) {
  const iconUrl = TECH_ICONS[tech];
  return (
    <div className="flex items-center gap-2 py-1.5 px-3 border border-border transition-colors duration-t hover:border-accent group">
      {iconUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={iconUrl}
          alt=""
          width={16}
          height={16}
          className="object-contain flex-shrink-0"
          aria-hidden="true"
        />
      )}
      <span className="font-mono text-11 uppercase tracking-mono text-muted group-hover:text-primary transition-colors duration-t">
        {tech}
      </span>
    </div>
  );
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen">
      <section className="max-w-section mx-auto px-10 pt-32 pb-24 max-sm:px-5 max-sm:pt-24 max-sm:pb-16">

        {/* Top row: back link + project number */}
        <div className="flex items-center justify-between mb-10">
          <Link
            href="/#projects"
            className="font-mono text-11 uppercase tracking-mono text-muted hover:text-primary transition-colors duration-t"
          >
            ← BACK
          </Link>
          <span className="font-mono text-11 uppercase tracking-mono text-muted">
            PROJECT · {project.num}
          </span>
        </div>

        {/* Title + meta */}
        <h1 className="font-sans font-bold text-4xl tracking-subheading text-primary m-0 mb-3 max-sm:text-3xl">
          {project.title}
        </h1>
        <span className="font-mono text-11 uppercase tracking-mono text-muted">
          {project.meta}
        </span>

        <div className="border-t border-border mt-10 mb-10" />

        {/* Body bullets */}
        <ul className="m-0 p-0 list-none flex flex-col gap-3 max-w-[700px]">
          {project.body.map((b, i) => (
            <li key={i} className="relative pl-5 text-15 text-primary leading-relaxed">
              <span className="absolute left-0 text-muted select-none" aria-hidden="true">
                /
              </span>
              {b}
            </li>
          ))}
        </ul>

        <div className="border-t border-border mt-10 mb-8" />

        {/* Tech stack */}
        <div>
          <span className="font-mono text-11 uppercase tracking-mono-lg text-muted block mb-5">
            Tech Stack
          </span>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <TechBadge key={t} tech={t} />
            ))}
          </div>
        </div>

        {/* Links */}
        {project.links.length > 0 && (
          <>
            <div className="border-t border-border mt-10 mb-8" />
            <div className="flex flex-wrap gap-4">
              {project.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-11 uppercase tracking-mono text-muted border border-border px-4 py-2 hover:text-primary hover:border-accent transition-colors duration-t"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </>
        )}

      </section>
    </main>
  );
}
