"use client";

import { motion, useReducedMotion } from "framer-motion";
import GlowCard from "@/components/ui/GlowCard";
import ScrambleLink from "@/components/ui/ScrambleLink";

const LINKS = [
  { label: "Email",    value: "loudiyaymendev@gmail.com", href: "", external: false, copyValue: "loudiyaymendev@gmail.com" },
  { label: "GitHub",   value: "github.com/loudiyaymen",   href: "https://github.com/loudiyaymen",   external: true },
  { label: "LinkedIn", value: "linkedin.com/in/aymen-loudiy", href: "https://linkedin.com/in/aymen-loudiy", external: true },
];

export default function Contact() {
  const reduce = useReducedMotion();

  const item = {
    hidden:  { opacity: 0, y: reduce ? 0 : 20, filter: reduce ? "none" : "blur(6px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)",
               transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 max-w-section mx-auto px-6 md:px-10 py-24 md:py-32"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div variants={item} className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted font-sans mb-2">
            05 / Contact
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl gradient-text inline-block">
            Get in touch
          </h2>
        </motion.div>

        <motion.div variants={item}>
          <GlowCard className="max-w-[560px] p-8">
            {LINKS.map((l) => (
              <ScrambleLink
                key={l.label}
                href={l.href}
                label={l.label}
                value={l.value}
                external={l.external}
                copyValue={"copyValue" in l ? l.copyValue : undefined}
              />
            ))}
          </GlowCard>
        </motion.div>
      </motion.div>
    </section>
  );
}
