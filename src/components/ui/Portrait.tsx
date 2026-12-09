"use client";

import Image from "next/image";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/** Portrait slot. Shows the photo from `site.portrait`, or a designed placeholder. */
export function Portrait({ label, className, priority, compact }: { label: string; className?: string; priority?: boolean; compact?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden bg-ink-2", className)}>
      {site.portrait ? (
        <Image
          src={site.portrait}
          alt={site.name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, 90vw"
          className="object-cover grayscale-[0.2]"
        />
      ) : (
        <div className="absolute inset-0">
          {/* placeholder: contour lines + monogram */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden>
            {Array.from({ length: 14 }).map((_, i) => (
              <ellipse key={i} cx="150" cy="170" rx={30 + i * 12} ry={40 + i * 14} fill="none" stroke="rgba(255,255,255,0.05)" />
            ))}
            <circle cx="150" cy="150" r="46" fill="rgba(255,255,255,0.04)" />
            <path d="M60 400c10-90 50-140 90-140s80 50 90 140" fill="rgba(255,255,255,0.04)" />
          </svg>
          <div className={cn("absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-line px-4 py-3", compact && "justify-end px-2 py-1.5")} title={label}>
            {!compact && <span className="eyebrow">{label}</span>}
            <span className="eyebrow text-accent">MKÇ</span>
          </div>
        </div>
      )}
    </div>
  );
}
