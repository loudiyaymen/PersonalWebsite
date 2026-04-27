interface TagProps {
  children: React.ReactNode;
}

export default function Tag({ children }: TagProps) {
  return (
    <span className="font-mono text-11 uppercase tracking-mono text-muted hover:text-primary transition-colors duration-t select-none">
      <span className="text-muted" aria-hidden="true">[ </span>
      {children}
      <span className="text-muted" aria-hidden="true"> ]</span>
    </span>
  );
}
