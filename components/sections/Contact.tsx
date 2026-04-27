"use client";

import { motion, type Variants } from "framer-motion";
import ScrambleLink from "@/components/ui/ScrambleLink";

const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const LINKS = [
  {
    label:    "Email",
    value:    "loudiyaymendev@gmail.com",
    href:     "mailto:loudiyaymendev@gmail.com",
    external: false,
  },
  {
    label:    "GitHub",
    value:    "github.com/aymenloudiy",
    href:     "https://github.com/aymenloudiy",
    external: true,
  },
  {
    label:    "LinkedIn",
    value:    "linkedin.com/in/aymen-loudiy",
    href:     "https://linkedin.com/in/aymen-loudiy",
    external: true,
  },
] as const;

export default function Contact() {
  return (
    <motion.section
      id="contact"
      variants={FADE_UP}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className="max-w-section mx-auto px-10 py-30 border-t border-border max-sm:px-5 max-sm:py-20"
    >
      {/* Section header */}
      <div className="flex items-baseline justify-between border-b border-border pb-4 mb-12">
        <h2 className="font-sans font-bold text-2xl tracking-subheading text-primary m-0">
          Contact
        </h2>
        <span className="font-mono text-11 uppercase tracking-mono-xl text-muted">/ 05</span>
      </div>

      {/* Contact rows */}
      <div className="max-w-[720px] flex flex-col">
        {LINKS.map((l) => (
          <ScrambleLink
            key={l.label}
            href={l.href}
            label={l.label}
            value={l.value}
            external={l.external}
          />
        ))}
      </div>
    </motion.section>
  );
}
