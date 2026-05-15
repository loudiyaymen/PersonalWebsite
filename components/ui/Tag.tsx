interface TagProps {
  children: React.ReactNode;
  glow?: boolean;
}

export default function Tag({ children, glow = false }: TagProps) {
  return (
    <span
      className={[
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium font-sans transition-all",
        "glass text-muted hover:text-primary hover:scale-105 cursor-default select-none",
        glow ? "hover:shadow-[0_0_16px_rgba(139,92,246,0.35)]" : "",
      ].join(" ")}
      style={{ transitionDuration: "180ms" }}
    >
      {children}
    </span>
  );
}
