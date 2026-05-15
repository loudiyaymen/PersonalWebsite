"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import PanelDots   from "@/components/ui/PanelDots";
import HeroPanel       from "./HeroPanel";
import AboutPanel      from "./AboutPanel";
import ProjectsPanel   from "./ProjectsPanel";
import ExperiencePanel from "./ExperiencePanel";
import SkillsPanel     from "./SkillsPanel";
import ContactPanel    from "./ContactPanel";

const LABELS = ["Hero", "About", "Projects", "Experience", "Skills", "Contact"];

export default function PanelContainer() {
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLElement>(null);

  /* Track active panel via IntersectionObserver on the scroll container */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const panels = Array.from(container.querySelectorAll<HTMLElement>("[data-panel-idx]"));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const i = Number(entry.target.getAttribute("data-panel-idx"));
            setActiveIdx(i);
          }
        }
      },
      { root: container, threshold: 0.5 },
    );

    panels.forEach((p) => observer.observe(p));
    return () => observer.disconnect();
  }, []);

  const scrollToPanel = useCallback((idx: number) => {
    const container = containerRef.current;
    if (!container) return;
    const panel = container.querySelector<HTMLElement>(`[data-panel-idx="${idx}"]`);
    panel?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      <PanelDots
        active={activeIdx}
        total={LABELS.length}
        labels={LABELS}
        onDotClick={scrollToPanel}
      />

      <main
        ref={containerRef}
        id="main-content"
        className="h-dvh overflow-y-scroll no-scrollbar snap-y snap-mandatory overscroll-none"
      >
        <HeroPanel       panelIdx={0} onNavigate={scrollToPanel} />
        <AboutPanel      panelIdx={1} />
        <ProjectsPanel   panelIdx={2} />
        <ExperiencePanel panelIdx={3} />
        <SkillsPanel     panelIdx={4} />
        <ContactPanel    panelIdx={5} />
      </main>
    </>
  );
}
