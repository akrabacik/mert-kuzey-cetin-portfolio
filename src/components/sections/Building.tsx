"use client";

import { useLang } from "@/lib/i18n";
import { ui } from "@/content/ui";
import { building } from "@/content/building";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";
import { GetLayersSlot } from "@/components/getlayers/GetLayersSlot";

export function Building() {
  const { t } = useLang();
  const loop = [...building, ...building];
  return (
    <section id="building" className="relative z-10 overflow-hidden border-t border-line bg-ink-2/50 py-28 md:py-40">
      <GetLayersSlot name="buildingBackground" fallback={<Orbit />} />

      <div className="container-x relative">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="eyebrow text-accent">05</span>
            <span className="eyebrow">{t(ui.building.label)}</span>
          </div>
        </Reveal>
        <SplitText
          as="h2"
          text={t(ui.building.title)}
          className="mt-8 max-w-[14ch] text-[clamp(2.75rem,8vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.045em]"
        />
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-md text-mute">{t(ui.building.body)}</p>
        </Reveal>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {building.map((b, i) => (
            <Reveal as="li" key={b.en} delay={i * 0.05} className="group relative flex min-h-[150px] flex-col justify-between bg-ink/90 p-6 backdrop-blur-sm">
              <span className="eyebrow transition-colors group-hover:text-accent">→ {String(i + 1).padStart(2, "0")}</span>
              <span className="text-xl font-medium tracking-tight md:text-2xl">{t(b)}</span>
              <span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-700 group-hover:w-full" aria-hidden />
            </Reveal>
          ))}
        </ul>
      </div>

      {/* marquee */}
      <div className="relative mt-20 flex overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]" aria-hidden>
        <div className="flex shrink-0 animate-marquee gap-12 whitespace-nowrap pr-12">
          {loop.map((b, i) => (
            <span key={i} className="flex items-center gap-12 text-3xl font-medium tracking-tight text-mute/60 md:text-5xl">
              {t(b)} <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Subtle animated orbit graphic (pure CSS/SVG, no JS). */
function Orbit() {
  return (
    <div className="pointer-events-none absolute -right-[20vw] top-0 h-[90vw] max-h-[1100px] w-[90vw] max-w-[1100px] opacity-60 md:-right-[8vw] md:h-[60vw] md:w-[60vw]" aria-hidden>
      <svg viewBox="0 0 600 600" className="h-full w-full">
        <g className="origin-center animate-spin-slow" style={{ transformBox: "fill-box" }}>
          <circle cx="300" cy="300" r="280" fill="none" stroke="rgba(255,255,255,0.05)" />
          <circle cx="300" cy="20" r="4" fill="#537AFF" />
          <circle cx="20" cy="300" r="2.5" fill="#F2F2F2" opacity=".5" />
        </g>
        <g className="origin-center [animation:spin_38s_linear_infinite_reverse]" style={{ transformBox: "fill-box" }}>
          <circle cx="300" cy="300" r="200" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="2 6" />
          <circle cx="500" cy="300" r="3" fill="#F2F2F2" opacity=".7" />
          <circle cx="158" cy="158" r="2" fill="#537AFF" />
        </g>
        <g className="origin-center [animation:spin_24s_linear_infinite]" style={{ transformBox: "fill-box" }}>
          <circle cx="300" cy="300" r="120" fill="none" stroke="rgba(83,122,255,0.18)" />
          <circle cx="300" cy="420" r="3" fill="#537AFF" />
        </g>
        <circle cx="300" cy="300" r="40" fill="none" stroke="rgba(255,255,255,0.08)" />
      </svg>
    </div>
  );
}
