"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MapPin } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/content/ui";
import { experience } from "@/content/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative z-10 border-t border-line bg-ink-2/40 py-28 md:py-40">
      <div className="container-x">
        <SectionHeading index="02" label={t(ui.experience.label)} title={t(ui.experience.title)} />

        <div ref={ref} className="relative mt-16 md:mt-24">
          {/* rail */}
          <div className="absolute bottom-0 left-[7px] top-2 w-px bg-line md:left-[calc(25%+7px)]" aria-hidden>
            <motion.div style={{ height: fill }} className="w-px bg-accent" />
          </div>

          <ol className="space-y-16 md:space-y-20">
            {experience.map((e) => (
              <li key={e.company} className="relative grid gap-8 pl-10 md:grid-cols-12 md:pl-0">
                <span className="absolute left-0 top-2 grid h-[15px] w-[15px] place-items-center rounded-full border border-accent bg-ink md:left-[25%]" aria-hidden>
                  <span className="h-[5px] w-[5px] rounded-full bg-accent" />
                </span>

                <Reveal className="md:col-span-3 md:pr-10">
                  <div className="md:sticky md:top-28">
                    {e.period && <p className="eyebrow mb-2 text-accent">{e.period}</p>}
                    <h3 className={e.areas.length ? "text-3xl font-semibold tracking-[-0.03em]" : "text-2xl font-semibold tracking-[-0.03em]"}>{e.company}</h3>
                    {e.title && <p className="mt-2 text-mute">{t(e.title)}</p>}
                    <p className="mt-4 flex items-center gap-1.5 text-sm text-mute">
                      <MapPin size={13} aria-hidden /> {t(e.location)}
                    </p>
                  </div>
                </Reveal>

                <div className="md:col-span-9 md:pl-14">
                  <Reveal>
                    <p className={e.areas.length ? "max-w-2xl text-lg leading-relaxed text-fg/90 md:text-xl" : "max-w-2xl leading-relaxed text-mute"}>{t(e.summary)}</p>
                  </Reveal>
                  {e.areas.length > 0 && (
                    <Reveal delay={0.1}>
                      <p className="eyebrow mb-4 mt-12">{t(ui.experience.areas)}</p>
                    </Reveal>
                  )}
                  <ul className="grid sm:grid-cols-2">
                    {e.areas.map((a, i) => (
                      <Reveal as="li" key={a.en} delay={0.04 * i} className="group flex items-center gap-4 border-b border-line py-4 transition-colors hover:border-line-2">
                          <span className="eyebrow w-6 transition-colors group-hover:text-accent">{String(i + 1).padStart(2, "0")}</span>
                          <span className="tracking-tight transition-transform duration-500 group-hover:translate-x-1">{t(a)}</span>
                      </Reveal>
                    ))}
                  </ul>
                  {e.responsibilities && e.responsibilities.length > 0 && (
                    <ul className="mt-10 space-y-3">
                      {e.responsibilities.map((r) => (
                        <Reveal as="li" key={r.en} className="flex gap-3 text-[0.95rem] leading-relaxed text-mute">
                          <span className="mt-[0.55em] h-px w-3 shrink-0 bg-accent" aria-hidden />
                          {t(r)}
                        </Reveal>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}

          </ol>
        </div>
      </div>
    </section>
  );
}
