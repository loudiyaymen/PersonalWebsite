"use client";

import { useRef, useCallback } from "react";

const CHARS = "!<>-_\\/[]{}—=+*^?#";

interface ScrambleLinkProps {
  href: string;
  label: string;
  value: string;
  external?: boolean;
}

export default function ScrambleLink({ href, label, value, external }: ScrambleLinkProps) {
  const valRef    = useRef<HTMLSpanElement>(null);
  const abortRef  = useRef<(() => void) | null>(null);

  const scramble = useCallback(() => {
    if (abortRef.current) abortRef.current();
    const el = valRef.current as HTMLSpanElement | null;
    if (!el) return;
    const target_el: HTMLSpanElement = el;

    const target = value;
    const len    = target.length;
    let frame    = 0;
    let stopped  = false;

    abortRef.current = () => { stopped = true; };

    const queue = Array.from({ length: len }, (_, i) => ({
      to:    target[i],
      start: Math.floor(Math.random() * 8),
      end:   Math.floor(8 + Math.random() * 12),
    }));

    function tick() {
      if (stopped) return;
      let out = "";
      let done = 0;
      for (const q of queue) {
        if (frame >= q.end)        { done++; out += q.to; }
        else if (frame >= q.start) { out += CHARS[Math.floor(Math.random() * CHARS.length)]; }
        else                       { out += q.to; }
      }
      target_el.textContent = out;
      if (done === len) return;
      frame++;
      requestAnimationFrame(tick);
    }

    tick();
  }, [value]);

  const reset = useCallback(() => {
    if (abortRef.current) abortRef.current();
    if (valRef.current) valRef.current.textContent = value;
  }, [value]);

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseEnter={scramble}
      onMouseLeave={reset}
      className="grid items-center gap-6 py-5 border-b border-border transition-colors duration-t hover:border-accent group
                 [grid-template-columns:100px_1fr_auto]
                 first:border-t
                 max-sm:[grid-template-columns:80px_1fr_auto] max-sm:gap-3"
    >
      <span className="font-mono text-11 uppercase tracking-mono-lg text-muted">
        {label}
      </span>
      <span
        ref={valRef}
        className="font-mono text-sm tracking-mono text-primary transition-colors duration-t group-hover:text-accent"
      >
        {value}
      </span>
      <span
        aria-hidden="true"
        className="font-mono text-11 text-muted transition-all duration-t group-hover:text-accent group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  );
}
