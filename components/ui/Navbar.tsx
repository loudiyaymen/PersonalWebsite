"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

const NAV_LINKS = [
  { id: "about",      label: "ABOUT" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "projects",   label: "PROJECTS" },
  { id: "skills",     label: "SKILLS" },
  { id: "contact",    label: "CONTACT" },
] as const;

type SectionId = (typeof NAV_LINKS)[number]["id"];

export default function Navbar() {
  const pathname  = usePathname();
  const isHome    = pathname === "/";

  const [active,   setActive]   = useState<SectionId | "">("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLight,  setIsLight]  = useState(true);

  useEffect(() => {
    setIsLight(document.documentElement.getAttribute("data-theme") === "light");
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const els = NAV_LINKS
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id as SectionId);
        });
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
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    window.dispatchEvent(new CustomEvent("theme-change"));
  };

  return (
    <nav aria-label="Primary" className="fixed inset-x-0 top-0 z-50 pointer-events-none">
      {/* Bar */}
      <div
        className={[
          "flex items-center justify-between h-16 px-10 max-sm:h-14 max-sm:px-5 transition-all duration-300",
          scrolled ? "nav-scrolled" : "",
        ].join(" ")}
      >
        {/* Logo + name */}
        <div className="flex items-center gap-2.5 pointer-events-auto select-none">
          <Image src="/logo.png" alt="Aymen Loudiy" width={28} height={28} priority />
          <span className="font-sans font-medium text-sm tracking-subheading text-primary">
            AYMEN&nbsp;LOUDIY
          </span>
        </div>

        {/* Desktop links + theme toggle */}
        <div className="hidden md:flex items-center gap-7 pointer-events-auto">
          {NAV_LINKS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => handleNavClick(id)}
              className={[
                "font-mono text-11 uppercase tracking-mono transition-colors duration-t",
                active === id
                  ? "text-accent [text-shadow:0_0_12px_var(--accent-glow)]"
                  : "text-muted hover:text-primary",
              ].join(" ")}
            >
              {label}
            </button>
          ))}
          <button
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            className="font-mono text-11 uppercase tracking-mono text-muted hover:text-primary transition-colors duration-t"
          >
            {isLight ? "[ DARK ]" : "[ LIGHT ]"}
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden pointer-events-auto font-mono text-11 uppercase tracking-mono text-muted hover:text-primary transition-colors duration-t"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "[ CLOSE ]" : "[ MENU ]"}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden pointer-events-auto bg-bg border-t border-border px-5 pb-4 flex flex-col">
          {NAV_LINKS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => handleNavClick(id)}
              className={[
                "font-mono text-11 uppercase tracking-mono text-left py-3 border-b transition-colors duration-t",
                active === id
                  ? "text-accent border-accent"
                  : "text-muted border-border hover:text-primary",
              ].join(" ")}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => { toggleTheme(); setMenuOpen(false); }}
            className="font-mono text-11 uppercase tracking-mono text-left py-3 text-muted hover:text-primary transition-colors duration-t"
          >
            {isLight ? "[ DARK ]" : "[ LIGHT ]"}
          </button>
        </div>
      )}
    </nav>
  );
}
