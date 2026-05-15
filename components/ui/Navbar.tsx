"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const NAV_LINKS = [
  { id: "about",      label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects",   label: "Projects" },
  { id: "skills",     label: "Skills" },
  { id: "contact",    label: "Contact" },
] as const;

type SectionId = (typeof NAV_LINKS)[number]["id"];

export default function Navbar() {
  const pathname           = usePathname();
  const isHome             = pathname === "/";
  const [active, setActive]     = useState<SectionId | "">("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLight, setIsLight]   = useState(true);

  useEffect(() => {
    setIsLight(document.documentElement.getAttribute("data-theme") !== "dark");
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const els = NAV_LINKS
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id as SectionId); });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    els.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!isHome) setActive("");
  }, [isHome]);

  useEffect(() => {
    const collapse = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", collapse);
    return () => window.removeEventListener("resize", collapse);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    if (isHome) {
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.setAttribute("data-theme", next ? "light" : "dark");
    localStorage.setItem("theme", next ? "light" : "dark");
  };

  return (
    <nav aria-label="Primary" className="fixed inset-x-0 top-0 z-50">
      {/* Main bar */}
      <div
        className="glass border-b border-[var(--glass-border)] flex items-center justify-between h-16 px-6 md:px-10"
        style={{ borderRadius: 0 }}
      >
        {/* Brand */}
        <a
          href="/"
          className="flex items-center gap-2.5 font-display font-semibold text-sm text-primary hover:text-accent transition-colors duration-200"
        >
          <Image src="/logo.png" alt="" width={26} height={26} className="rounded-md" priority aria-hidden="true" />
          Aymen Loudiy
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => handleNavClick(id)}
              className={[
                "relative px-4 py-2 text-sm font-sans font-medium rounded-full transition-colors duration-200",
                active === id
                  ? "text-accent"
                  : "text-muted hover:text-primary",
              ].join(" ")}
            >
              {label}
              {active === id && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute inset-0 rounded-full glass"
                  style={{ zIndex: -1 }}
                  transition={{ type: "spring", bounce: 0.25, duration: 0.4 }}
                />
              )}
            </button>
          ))}

          <button
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            className="ml-3 p-2 rounded-full glass text-muted hover:text-primary transition-colors duration-200"
          >
            {isLight ? "🌙" : "☀️"}
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-full glass text-muted hover:text-primary transition-colors duration-200"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span className="text-sm font-sans">{menuOpen ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden glass border-b border-[var(--glass-border)] px-6 py-4 flex flex-col gap-1"
            style={{ borderRadius: 0 }}
          >
            {NAV_LINKS.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => handleNavClick(id)}
                className={[
                  "text-left px-4 py-3 rounded-xl text-sm font-sans font-medium transition-colors duration-200",
                  active === id
                    ? "text-accent glass"
                    : "text-muted hover:text-primary hover:bg-white/5",
                ].join(" ")}
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => { toggleTheme(); setMenuOpen(false); }}
              className="text-left px-4 py-3 rounded-xl text-sm font-sans text-muted hover:text-primary hover:bg-white/5 transition-colors duration-200"
            >
              {isLight ? "Dark mode" : "Light mode"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
