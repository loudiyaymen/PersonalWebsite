"use client";

import { motion, type Variants } from "framer-motion";
import ScrambleLink from "@/components/ui/ScrambleLink";

const SECTION: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const ITEM: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const LINKS = [
  {
    label:     "Email",
    value:     "loudiyaymendev@gmail.com",
    href:      "",
    external:  false,
    copyValue: "loudiyaymendev@gmail.com",
  },
  {
    label:    "GitHub",
    value:    "github.com/loudiyaymen",
    href:     "https://github.com/loudiyaymen",
    external: true,
  },
  {
    label:    "LinkedIn",
    value:    "linkedin.com/in/aymen-loudiy",
    href:     "https://linkedin.com/in/aymen-loudiy",
    external: true,
  },
];

export default function Contact() {
  return (
    <motion.section
      id="contact"
      variants={SECTION}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      className="scroll-mt-20 max-w-section mx-auto px-10 py-30 border-t border-border max-sm:px-5 max-sm:py-20"
    >
      <motion.div
        variants={ITEM}
        className="flex items-baseline justify-between border-b border-border pb-4 mb-12 pt-6"
      >
        <h2 className="font-sans font-bold text-2xl tracking-subheading text-primary m-0">
          Contact
        </h2>
        <span className="font-mono text-11 uppercase tracking-mono-xl text-muted">/ 05</span>
      </motion.div>

      <div className="max-w-[720px] flex flex-col">
        {LINKS.map((l) => (
          <motion.div key={l.label} variants={ITEM}>
            <ScrambleLink
              href={l.href}
              label={l.label}
              value={l.value}
              external={l.external}
              copyValue={"copyValue" in l ? l.copyValue : undefined}
            />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
