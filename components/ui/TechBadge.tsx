"use client";

import { useState } from "react";
import { TECH_ICONS } from "@/data/tech-icons";

export default function TechBadge({ tech }: { tech: string }) {
  const [imgFailed, setImgFailed] = useState(false);
  const iconUrl = TECH_ICONS[tech];
  // Icons forced to a light fill colour need CSS inversion in light mode
  const isMuted = !!iconUrl && iconUrl.includes("e8e6e0");

  return (
    <div className="flex items-center gap-2 py-1.5 px-3 border border-border transition-colors duration-t hover:border-accent group">
      {iconUrl && !imgFailed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={iconUrl}
          alt=""
          width={16}
          height={16}
          {...(isMuted ? { "data-muted": "" } : {})}
          className="object-contain flex-shrink-0"
          aria-hidden="true"
          onError={() => setImgFailed(true)}
        />
      )}
      <span className="font-mono text-11 uppercase tracking-mono text-muted group-hover:text-primary transition-colors duration-t">
        {tech}
      </span>
    </div>
  );
}
