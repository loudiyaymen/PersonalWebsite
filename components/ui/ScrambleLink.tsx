"use client";

import { useRef, useCallback, useState } from "react";

const CHARS = "!<>-_\\/[]{}=+*^?#@~";

interface Props {
  href: string;
  label: string;
  value: string;
  external?: boolean;
  copyValue?: string;
}

export default function ScrambleLink({ href, label, value, external, copyValue }: Props) {
  const valRef   = useRef<HTMLSpanElement>(null);
  const abortRef = useRef<(() => void) | null>(null);
  const [copied, setCopied] = useState(false);

  const scramble = useCallback(() => {
    if (abortRef.current) abortRef.current();
    const el = valRef.current;
    if (!el) return;
    const target = value;
    let frame = 0;
    let stopped = false;
    abortRef.current = () => { stopped = true; };
    const queue = Array.from({ length: target.length }, (_, i) => ({
      to:    target[i],
      start: Math.floor(Math.random() * 6),
      end:   Math.floor(6 + Math.random() * 10),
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
      el!.textContent = out;
      if (done === target.length) return;
      frame++;
      requestAnimationFrame(tick);
    }
    tick();
  }, [value]);

  const reset = useCallback(() => {
    if (abortRef.current) abortRef.current();
    if (valRef.current) valRef.current.textContent = value;
  }, [value]);

  const handleCopy = useCallback((e: React.MouseEvent) => {
    if (!copyValue) return;
    e.preventDefault();
    navigator.clipboard.writeText(copyValue).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [copyValue]);

  const inner = (
    <div className="flex items-center justify-between py-4 group">
      <div className="flex items-center gap-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-muted w-24 shrink-0 font-sans">
          {label}
        </span>
        <span
          ref={valRef}
          className="text-sm font-sans text-primary transition-colors duration-200 group-hover:text-accent"
        >
          {value}
        </span>
      </div>
      <span
        aria-hidden="true"
        className="text-muted transition-all duration-200 group-hover:text-accent group-hover:translate-x-1 shrink-0 ml-4"
      >
        {copied ? "✓" : "→"}
      </span>
    </div>
  );

  const sharedClass =
    "block border-b border-[var(--glass-border)] last:border-b-0 transition-colors duration-200 hover:bg-white/5 px-2 -mx-2 rounded-lg";

  if (copyValue) {
    return (
      <button
        onClick={handleCopy}
        onMouseEnter={scramble}
        onMouseLeave={reset}
        className={`${sharedClass} w-full text-left`}
      >
        {inner}
      </button>
    );
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseEnter={scramble}
      onMouseLeave={reset}
      className={sharedClass}
    >
      {inner}
    </a>
  );
}
