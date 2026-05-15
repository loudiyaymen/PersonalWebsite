export default function Footer() {
  return (
    <footer className="border-t border-[var(--glass-border)] max-w-section mx-auto px-6 md:px-10 py-8 flex items-center justify-between flex-wrap gap-4">
      <span className="text-xs font-sans text-muted">
        © 2026 Aymen Loudiy
      </span>
      <span className="text-xs font-sans text-muted opacity-60">
        Built with Next.js · Deployed on Vercel
      </span>
    </footer>
  );
}
