"use client";

import { useRef, useState, useCallback, useEffect } from "react";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  href?: string;
  onClick?: () => void;
}

export default function GlowCard({
  children,
  className = "",
  as: Tag = "div",
  href,
  onClick,
}: GlowCardProps) {
  const ref                     = useRef<HTMLDivElement>(null);
  const [pos, setPos]           = useState({ x: 0, y: 0 });
  const [hovered, setHovered]   = useState(false);
  const [canGlow, setCanGlow]   = useState(false);

  useEffect(() => {
    setCanGlow(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  const props: Record<string, unknown> = {
    ref,
    onMouseMove: canGlow ? onMouseMove : undefined,
    onMouseEnter: canGlow ? () => setHovered(true) : undefined,
    onMouseLeave: canGlow ? () => setHovered(false) : undefined,
    className: `relative glass rounded-glass overflow-hidden transition-all duration-300 ${className}`,
    onClick,
  };
  if (href) props.href = href;

  return (
    <Tag {...props}>
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none rounded-glass transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(320px circle at ${pos.x}px ${pos.y}px, rgba(139,92,246,0.10), transparent 70%)`,
        }}
      />
      {children}
    </Tag>
  );
}
