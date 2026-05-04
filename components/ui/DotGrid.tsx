"use client";

import { useEffect, useRef } from "react";

const DOT_GAP   = 28;
const DOT_SIZE  = 2;
const RADIUS    = 140;
const RADIUS_SQ = RADIUS * RADIUS;

interface Dot { el: HTMLSpanElement; x: number; y: number }

function readColors() {
  const s = getComputedStyle(document.documentElement);
  return {
    cBorder:   s.getPropertyValue("--border").trim(),
    cDotHover: s.getPropertyValue("--dot-hover").trim(),
    cAccent:   s.getPropertyValue("--accent").trim(),
  };
}

export default function DotGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dotsRef      = useRef<Dot[]>([]);
  const mouseRef     = useRef({ x: -9999, y: -9999 });
  const tickingRef   = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Mutable colors — refreshed on build() and theme-change
    let colors = readColors();

    function build() {
      if (!container) return;
      colors = readColors();

      if (window.innerWidth < 768) { container.innerHTML = ""; dotsRef.current = []; return; }

      container.innerHTML = "";
      const { width, height } = container.getBoundingClientRect();
      const cols = Math.ceil(width  / DOT_GAP) + 1;
      const rows = Math.ceil(height / DOT_GAP) + 1;
      const frag = document.createDocumentFragment();
      const next: Dot[] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const span = document.createElement("span");
          const x = c * DOT_GAP;
          const y = r * DOT_GAP;
          span.style.cssText =
            `position:absolute;left:${x}px;top:${y}px;` +
            `width:${DOT_SIZE}px;height:${DOT_SIZE}px;` +
            `background:${colors.cBorder};border-radius:50%;opacity:0.55;` +
            `will-change:opacity,background-color;` +
            `transition:opacity 120ms linear,background-color 120ms linear;` +
            `pointer-events:none;`;
          frag.appendChild(span);
          next.push({ el: span, x, y });
        }
      }

      container.appendChild(frag);
      dotsRef.current = next;
    }

    function paint() {
      tickingRef.current = false;
      const { x: mx, y: my } = mouseRef.current;
      for (const d of dotsRef.current) {
        const dist2 = (d.x - mx) ** 2 + (d.y - my) ** 2;
        if (dist2 < RADIUS_SQ) {
          const t = 1 - dist2 / RADIUS_SQ;
          d.el.style.opacity = (0.55 + t * 0.45).toFixed(2);
          d.el.style.backgroundColor = t > 0.7 ? colors.cAccent : colors.cDotHover;
        } else {
          d.el.style.opacity = "0.55";
          d.el.style.backgroundColor = colors.cBorder;
        }
      }
    }

    function onMove(e: MouseEvent) {
      const r = (container as HTMLDivElement).getBoundingClientRect();
      mouseRef.current = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (!tickingRef.current) { tickingRef.current = true; requestAnimationFrame(paint); }
    }

    function onLeave() {
      mouseRef.current = { x: -9999, y: -9999 };
      requestAnimationFrame(paint);
    }

    build();

    const hero = container.parentElement;
    hero?.addEventListener("mousemove", onMove);
    hero?.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", build);
    // Rebuild with fresh CSS vars whenever the theme toggles
    window.addEventListener("theme-change", build);

    return () => {
      hero?.removeEventListener("mousemove", onMove);
      hero?.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", build);
      window.removeEventListener("theme-change", build);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none z-[1]"
    />
  );
}
