"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, STAGGER } from "@/lib/motion";
import GlowCard from "@/components/ui/GlowCard";
import ScrambleLink from "@/components/ui/ScrambleLink";

const LINKS = [
  { label: "Email",    value: "loudiyaymendev@gmail.com",          href: "",                                            external: false, copyValue: "loudiyaymendev@gmail.com" },
  { label: "GitHub",   value: "github.com/loudiyaymen",             href: "https://github.com/loudiyaymen",             external: true },
  { label: "LinkedIn", value: "linkedin.com/in/aymen-loudiy",       href: "https://linkedin.com/in/aymen-loudiy",       external: true },
] as const;

interface Props { panelIdx: number }

export default function ContactPanel({ panelIdx }: Props) {
  const reduce = useReducedMotion();
  const item   = fadeUp(reduce);

  return (
    <section
      data-panel-idx={panelIdx}
      className="panel flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Watermark */}
      <span
        aria-hidden="true"
        className="watermark absolute select-none"
        style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
      >
        HELLO.
      </span>

      <motion.div
        className="relative z-10 w-full max-w-[560px] px-6 md:px-10 pt-14 flex flex-col items-center text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={STAGGER}
      >
        <motion.div variants={item} className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted font-sans mb-2">05 / Contact</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl gradient-text inline-block">Get in touch</h2>
        </motion.div>

        <motion.div variants={item} className="w-full">
          <GlowCard className="p-8">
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

        <motion.p variants={item} className="mt-8 text-xs font-sans text-muted">
          © {new Date().getFullYear()} Aymen Loudiy
        </motion.p>
      </motion.div>
    </section>
  );
}
