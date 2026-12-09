"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/content/ui";
import { focusAreas } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Portrait } from "@/components/ui/Portrait";
import { cn } from "@/lib/utils";

export function About() {
  const { t } = useLang();
  const [hover, setHover] = useState<number | null>(null);

  return (
    <section id="about" className="relative z-10 py-28 md:py-40">
      <div className="container-x">
        <SectionHeading index="01" label={t(ui.about.label)} title={t(ui.about.title)} />

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <Portrait label={t(ui.about.photo)} className="aspect-[4/5] w-full max-w-sm rounded-[var(--radius-md)] border border-line" />
            </div>
          </Reveal>

          <div className="md:col-span-8 md:pl-6">
            <Reveal>
              <p className="text-[clamp(1.35rem,2.3vw,2rem)] font-medium leading-[1.3] tracking-[-0.02em] text-balance">{t(ui.about.p1)}</p>
            </Reveal>
            <div className="mt-10 grid gap-8 text-mute sm:grid-cols-2">
              <Reveal delay={0.1}>
                <p className="leading-relaxed">{t(ui.about.p2)}</p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="leading-relaxed">{t(ui.about.p3)}</p>
              </Reveal>
            </div>

            {/* focus map */}
            <Reveal delay={0.1} className="mt-20 grid items-center gap-10 border-t border-line pt-10 lg:grid-cols-[1fr_280px]">
              <div>
                <p className="eyebrow mb-6">{t(ui.about.interests)}</p>
                <ul>
                  {focusAreas.map((f, i) => (
                    <li
                      key={f.en}
                      onMouseEnter={() => setHover(i)}
                      onMouseLeave={() => setHover(null)}
                      className={cn(
                        "flex cursor-default items-baseline gap-5 border-b border-line py-3.5 transition-colors duration-300",
                        hover === null || hover === i ? "text-fg" : "text-mute/50",
                      )}
                    >
                      <span className={cn("eyebrow w-6 transition-colors", hover === i && "text-accent")}>0{i + 1}</span>
                      <span className="text-lg tracking-tight md:text-xl">{t(f)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <FocusMap active={hover} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function FocusMap({ active }: { active: number | null }) {
  const n = focusAreas.length;
  const pts = focusAreas.map((_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [140 + Math.cos(a) * 100, 140 + Math.sin(a) * 100] as const;
  });
  return (
    <svg viewBox="0 0 280 280" className="mx-auto hidden w-full max-w-[280px] lg:block" aria-hidden>
      <circle cx="140" cy="140" r="100" fill="none" stroke="rgba(255,255,255,0.06)" />
      <circle cx="140" cy="140" r="60" fill="none" stroke="rgba(255,255,255,0.04)" strokeDasharray="2 4" />
      {pts.map(([x, y], i) =>
        pts.slice(i + 1).map(([x2, y2], j) => (
          <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke={active === i || active === i + j + 1 ? "rgba(83,122,255,0.6)" : "rgba(255,255,255,0.05)"} style={{ transition: "stroke .4s" }} />
        )),
      )}
      {pts.map(([x, y], i) => (
        <g key={i}>
          <line x1="140" y1="140" x2={x} y2={y} stroke={active === i ? "#537AFF" : "rgba(255,255,255,0.08)"} style={{ transition: "stroke .4s" }} />
          <motion.circle cx={x} cy={y} animate={{ r: active === i ? 7 : 3.5 }} fill={active === i ? "#537AFF" : "#F2F2F2"} />
        </g>
      ))}
      <circle cx="140" cy="140" r="18" fill="#15171C" stroke="rgba(255,255,255,0.14)" />
      <text x="140" y="144" textAnchor="middle" fill="#F2F2F2" fontSize="10" fontFamily="var(--font-geist-mono)" letterSpacing="1">
        MKÇ
      </text>
    </svg>
  );
}
