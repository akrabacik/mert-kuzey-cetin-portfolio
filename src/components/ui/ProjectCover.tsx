import Image from "next/image";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const A = "#537AFF";
const S = "rgba(242,242,242,0.16)";
const S2 = "rgba(242,242,242,0.32)";

/**
 * Project cover. Uses `project.image` when provided, otherwise an abstract,
 * per-project illustration (clearly not a product screenshot).
 */
export function ProjectCover({ project, className, priority }: { project: Project; className?: string; priority?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden bg-ink-2", className)}>
      {project.image ? (
        <Image
          src={project.image}
          alt={project.name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-left-top transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
        />
      ) : (
        <svg
          viewBox="0 0 400 260"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
          aria-hidden
        >
          <defs>
            <pattern id={`g-${project.slug}`} width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,0.035)" />
            </pattern>
            <radialGradient id={`r-${project.slug}`} cx="70%" cy="30%" r="70%">
              <stop offset="0" stopColor={A} stopOpacity="0.14" />
              <stop offset="1" stopColor={A} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="260" fill={`url(#g-${project.slug})`} />
          <rect width="400" height="260" fill={`url(#r-${project.slug})`} />
          <Art kind={project.cover} />
        </svg>
      )}
    </div>
  );
}

function Art({ kind }: { kind: Project["cover"] }) {
  switch (kind) {
    case "catalog":
      return (
        <g>
          {Array.from({ length: 12 }).map((_, i) => {
            const x = 70 + (i % 4) * 68;
            const y = 50 + Math.floor(i / 4) * 58;
            const on = i === 6;
            return (
              <g key={i}>
                <rect x={x} y={y} width="56" height="46" rx="3" fill={on ? "rgba(83,122,255,0.12)" : "none"} stroke={on ? A : S} />
                <rect x={x + 8} y={y + 30} width={on ? 30 : 22} height="3" fill={on ? A : S2} />
                <rect x={x + 8} y={y + 37} width="14" height="2" fill={S} />
              </g>
            );
          })}
        </g>
      );
    case "field":
      return (
        <g fill="none">
          {Array.from({ length: 9 }).map((_, i) => (
            <path
              key={i}
              d={`M-10 ${200 - i * 18} C 90 ${150 - i * 20}, 170 ${240 - i * 16}, 260 ${170 - i * 18} S 380 ${120 - i * 12}, 420 ${150 - i * 18}`}
              stroke={S}
            />
          ))}
          {[
            [110, 138],
            [232, 96],
            [312, 160],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="14" stroke={i === 1 ? A : S2} strokeDasharray="2 3" />
              <circle cx={x} cy={y} r="3.5" fill={i === 1 ? A : "#F2F2F2"} />
            </g>
          ))}
          <path d="M110 138 L232 96 L312 160" stroke={A} strokeWidth="1" strokeDasharray="4 4" />
        </g>
      );
    case "automation":
      return (
        <g fill="none">
          {[
            [100, 80],
            [100, 180],
            [200, 130],
            [300, 70],
            [300, 130],
            [300, 190],
          ].map(([x, y], i) => (
            <rect key={i} x={x - 22} y={y - 14} width="44" height="28" rx="3" stroke={i === 2 ? A : S2} fill={i === 2 ? "rgba(83,122,255,0.12)" : "#15171C"} />
          ))}
          {["M122 80 C150 80 150 130 178 130", "M122 180 C150 180 150 130 178 130", "M222 130 C250 130 250 70 278 70", "M222 130 L278 130", "M222 130 C250 130 250 190 278 190"].map(
            (d, i) => (
              <path key={i} d={d} stroke={i === 3 ? A : S} strokeDasharray={i === 3 ? "0" : "3 3"} />
            ),
          )}
          <circle r="3" fill={A}>
            <animateMotion dur="3.2s" repeatCount="indefinite" path="M122 80 C150 80 150 130 178 130 L222 130 L278 130" />
          </circle>
        </g>
      );
    case "schedule":
      return (
        <g>
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={i} x1="40" x2="370" y1={52 + i * 32} y2={52 + i * 32} stroke="rgba(255,255,255,0.06)" />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i} y1="40" y2="230" x1={60 + i * 42} x2={60 + i * 42} stroke="rgba(255,255,255,0.04)" />
          ))}
          {[
            [60, 40, 110, 0],
            [130, 72, 90, 0],
            [90, 104, 150, 1],
            [210, 136, 120, 0],
            [70, 168, 80, 0],
            [170, 168, 70, 2],
            [260, 200, 90, 0],
          ].map(([x, y, w, s], i) => (
            <rect
              key={i}
              x={x}
              y={y + 4}
              width={w}
              height="20"
              rx="2"
              fill={s === 1 ? "rgba(83,122,255,0.16)" : s === 2 ? "rgba(83,122,255,0.06)" : "rgba(242,242,242,0.06)"}
              stroke={s ? A : S}
              strokeDasharray={s === 2 ? "3 3" : "0"}
            />
          ))}
          <line x1="236" x2="236" y1="36" y2="232" stroke={A} />
        </g>
      );
    case "pharmacy":
      return (
        <g fill="none">
          {[40, 64, 52, 90, 76, 110, 98, 130].map((h, i) => (
            <rect key={i} x={70 + i * 26} y={210 - h} width="14" height={h} fill={i === 7 ? "rgba(83,122,255,0.25)" : "rgba(242,242,242,0.06)"} stroke={i === 7 ? A : S} />
          ))}
          <path d="M60 150 L110 130 L160 140 L210 100 L260 110 L320 66" stroke={A} />
          <g transform="translate(312 44)">
            <rect x="-4" y="-14" width="8" height="28" fill={A} />
            <rect x="-14" y="-4" width="28" height="8" fill={A} />
          </g>
        </g>
      );
    case "voice":
      return (
        <g>
          {Array.from({ length: 41 }).map((_, i) => {
            const h = 8 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.17)) * 90;
            const mid = i > 16 && i < 24;
            return <rect key={i} x={60 + i * 7} y={130 - h / 2} width="3" height={h} rx="1.5" fill={mid ? A : "rgba(242,242,242,0.28)"} />;
          })}
          <circle cx="200" cy="130" r="92" fill="none" stroke={S} strokeDasharray="2 4" />
        </g>
      );
  }
}
