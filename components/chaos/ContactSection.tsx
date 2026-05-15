"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EMAIL = "loudiyaymendev@gmail.com";

export default function ContactSection() {
  const reduce  = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      className="relative min-h-dvh flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "var(--fg)" }}
    >
      {/* ── background giant text ──────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        <span
          className="font-display font-black uppercase leading-none"
          style={{
            fontSize: "clamp(100px, 28vw, 340px)",
            color: "var(--bg)",
            opacity: 0.06,
            letterSpacing: "-0.06em",
            whiteSpace: "nowrap",
          }}
        >
          HELLO.
        </span>
      </div>

      {/* ── section label ─────────────────────────────────────────────── */}
      <motion.p
        className="absolute top-16 left-6 md:left-12 font-mono text-[11px] uppercase tracking-[0.25em]"
        style={{ color: "var(--bg)", opacity: 0.4 }}
        initial={reduce ? {} : { opacity: 0 }}
        whileInView={{ opacity: 0.4 }}
        viewport={{ once: true }}
      >
        05 / CONTACT
      </motion.p>

      {/* ── main content ──────────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">

        <motion.p
          className="font-mono text-sm uppercase tracking-[0.25em] mb-6"
          style={{ color: "var(--bg)", opacity: 0.5 }}
          initial={reduce ? {} : { opacity: 0, y: -10 }}
          whileInView={{ opacity: 0.5, y: 0 }}
          viewport={{ once: true }}
        >
          LET&apos;S TALK
        </motion.p>

        {/* clickable email — the main event */}
        <motion.button
          onClick={copyEmail}
          aria-label={copied ? "Email copied!" : "Copy email address"}
          className="font-display font-black uppercase leading-none text-center cursor-pointer block transition-all duration-200"
          style={{
            fontSize: "clamp(18px, 4vw, 56px)",
            color: copied ? "var(--mg)" : "var(--bg)",
            letterSpacing: "-0.02em",
          }}
          whileHover={reduce ? {} : { scale: 1.03 }}
          whileTap={reduce ? {} : { scale: 0.97 }}
          initial={reduce ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {EMAIL}
        </motion.button>

        <motion.p
          className="font-mono text-xs uppercase tracking-widest mt-4"
          style={{ color: "var(--bg)", opacity: 0.4 }}
          initial={reduce ? {} : { opacity: 0 }}
          whileInView={{ opacity: copied ? 1 : 0.4 }}
          viewport={{ once: true }}
          animate={{ opacity: copied ? 1 : 0.4, color: copied ? "var(--mg)" : "var(--bg)" }}
        >
          {copied ? "COPIED ✓" : "CLICK TO COPY"}
        </motion.p>

        {/* social links */}
        <motion.div
          className="flex items-center gap-8 mt-12"
          initial={reduce ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <a
            href="https://github.com/loudiyaymen"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm uppercase tracking-widest transition-all duration-200 hover:scale-105"
            style={{ color: "var(--bg)", opacity: 0.5 }}
            onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = "1"; (e.target as HTMLElement).style.color = "var(--cy)"; }}
            onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = "0.5"; (e.target as HTMLElement).style.color = "var(--bg)"; }}
          >
            GITHUB ↗
          </a>
          <span style={{ color: "var(--bg)", opacity: 0.2 }}>|</span>
          <a
            href="https://linkedin.com/in/aymen-loudiy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm uppercase tracking-widest transition-all duration-200 hover:scale-105"
            style={{ color: "var(--bg)", opacity: 0.5 }}
            onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = "1"; (e.target as HTMLElement).style.color = "var(--cy)"; }}
            onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = "0.5"; (e.target as HTMLElement).style.color = "var(--bg)"; }}
          >
            LINKEDIN ↗
          </a>
        </motion.div>
      </div>

      {/* ── footer ────────────────────────────────────────────────────── */}
      <p
        className="absolute bottom-8 font-mono text-[10px] uppercase tracking-[0.2em]"
        style={{ color: "var(--bg)", opacity: 0.25 }}
      >
        © {new Date().getFullYear()} AYMEN LOUDIY
      </p>

    </section>
  );
}
