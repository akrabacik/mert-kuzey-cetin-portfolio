"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/content/ui";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Portrait } from "@/components/ui/Portrait";
import { GetLayersSlot } from "@/components/getlayers/GetLayersSlot";
import { scrollToId } from "@/components/layout/SmoothScroll";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Layout follows the GetLayers "marcus-vane-hero" composition:
 * stacked role lines top-left, intro top-right, colossal two-line wordmark
 * pinned to the base, with the 3D scene as the focal centre.
 */
export function Hero() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "35%"]);
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const go = (id: string) => (e: React.MouseEvent) => {
    if (scrollToId(id)) e.preventDefault();
  };

  return (
    <section ref={ref} id="home" className="relative isolate flex h-[100svh] min-h-[640px] flex-col overflow-hidden">
      {/* 3D scene (GetLayers slot) */}
      <motion.div style={{ y: sceneY }} className="absolute inset-0 -z-10">
        <div className="absolute inset-x-0 bottom-0 top-[38%] md:top-[24%]">
          <GetLayersSlot name="heroBackground" />
        </div>
        {/* legibility scrims */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#08090B_85%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b from-ink via-ink/80 to-transparent md:h-48 md:via-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[45%] bg-gradient-to-r from-ink/80 to-transparent md:block" />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[40%] bg-gradient-to-l from-ink/80 to-transparent md:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-ink via-ink/70 to-transparent" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="container-x relative flex min-h-0 flex-1 flex-col pt-24 md:pt-28">
        {/* top band */}
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.05, duration: 0.6 }}
              className="eyebrow mb-6 flex items-center gap-3"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              {t(ui.hero.eyebrow)}
            </motion.p>
            <div className="space-y-1">
              {ui.hero.lines.map((l, i) => (
                <div key={i} className="overflow-hidden">
                  <motion.p
                    initial={reduce ? { opacity: 0 } : { y: "110%" }}
                    animate={reduce ? { opacity: 1 } : { y: "0%" }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.8, ease }}
                    className={`text-[clamp(1.6rem,3.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.035em] ${i === 2 ? "text-mute" : ""}`}
                  >
                    {t(l)}
                  </motion.p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease }}
            className="flex flex-col gap-8 md:col-span-5 md:items-end md:pt-10 md:text-right"
          >
            <p className="max-w-[26rem] text-[0.98rem] leading-relaxed text-mute">{t(ui.hero.body)}</p>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Button href="/#projects" onClick={go("projects")}>
                {t(ui.hero.primary)}
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
              </Button>
              <Button href="/#about" onClick={go("about")} variant="ghost">
                {t(ui.hero.secondary)}
              </Button>
            </div>
          </motion.div>
        </div>

        {/* middle band: portrait + location */}
        <div className="mt-auto flex items-end justify-between gap-6 pb-3 pt-6">
          <motion.button
            type="button"
            onClick={() => scrollToId("about")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="group flex items-center gap-3 text-mute"
            aria-label={t(ui.hero.scroll)}
          >
            <span className="relative h-12 w-px overflow-hidden bg-line-2">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-dot bg-fg" />
            </span>
            <span className="eyebrow transition-colors group-hover:text-fg">{t(ui.hero.scroll)}</span>
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease }}
            className="hidden items-end gap-4 sm:flex"
          >
            <div className="text-right">
              <p className="eyebrow">{t(ui.hero.based)}</p>
              <p className="mt-1 flex items-center justify-end gap-1.5 text-sm">
                <MapPin size={13} className="text-accent" aria-hidden />
                {t(site.location)}
              </p>
            </div>
            <Portrait compact label={t(ui.about.photo)} className="h-[124px] w-[96px] rounded-[var(--radius-sm)] border border-line" priority />
          </motion.div>
        </div>
      </motion.div>

      {/* colossal wordmark */}
      <motion.div style={{ y: wordY }} className="relative select-none overflow-hidden">
        <h1 className="sr-only">{site.name}</h1>
        <div aria-hidden className="display px-[1.5vw] pb-[1.5svh] text-[clamp(3.2rem,min(12vw,15svh),13rem)] uppercase">
          {["MERT KUZEY", "ÇETİN"].map((w, i) => (
            <div key={w} className="overflow-hidden pt-[0.12em] -mt-[0.12em] pb-[0.14em] -mb-[0.14em]">
              <motion.div
                initial={reduce ? { opacity: 0 } : { y: "100%" }}
                animate={reduce ? { opacity: 1 } : { y: "0%" }}
                transition={{ delay: 0.05 + i * 0.08, duration: 0.9, ease }}
                className={`flex items-baseline justify-between whitespace-nowrap ${i === 1 ? "text-transparent [-webkit-text-stroke:1px_rgba(242,242,242,0.55)]" : ""}`}
              >
                {w}
              </motion.div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
