"use client";

import { useState } from "react";
import { TECH_ICONS } from "@/data/tech-icons";

export default function TechBadge({ tech }: { tech: string }) {
  const [imgFailed, setImgFailed] = useState(false);
  const iconUrl = TECH_ICONS[tech];
  const isMuted = !!iconUrl && iconUrl.includes("e8e6e0");

  return (
    <div className="glass inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium font-sans text-muted hover:text-primary transition-colors duration-200 group">
      {iconUrl && !imgFailed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={iconUrl}
          alt=""
          width={14}
          height={14}
          {...(isMuted ? { "data-muted": "" } : {})}
          className="object-contain shrink-0 opacity-70 group-hover:opacity-100 transition-opacity duration-200"
          aria-hidden="true"
          onError={() => setImgFailed(true)}
        />
      )}
      {tech}
    </div>
  );
}
