"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/content/ui";
import { projects, statusLabel } from "@/content/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/types";

// editorial rhythm: wide / narrow, narrow / wide, half / half
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-6", "lg:col-span-6"];
const ratios = ["aspect-[16/10]", "aspect-[4/3.6]", "aspect-[4/3.6]", "aspect-[16/10]", "aspect-[16/10]", "aspect-[16/10]"];

export function Projects() {
  const { t } = useLang();
  return (
    <section id="projects" className="relative z-10 py-28 md:py-40">
      <div className="container-x">
        <SectionHeading index="03" label={t(ui.projects.label)} title={t(ui.projects.title)}>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-mute">{t(ui.projects.intro)}</p>
          </Reveal>
        </SectionHeading>

        <div className="mt-16 grid gap-x-6 gap-y-16 md:mt-24 md:grid-cols-2 lg:grid-cols-12">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.1} className={spans[i % spans.length]}>
              <ProjectCard project={p} ratio={ratios[i % ratios.length]} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project: p, ratio }: { project: Project; ratio: string }) {
  const { t } = useLang();
  return (
    <Link href={`/projects/${p.slug}`} className="group block">
      <div className="relative">
        <ProjectCover project={p} className={cn(ratio, "rounded-[var(--radius-md)] border border-line transition-colors duration-500 group-hover:border-line-2")} />
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="eyebrow text-fg/80">{p.index}</span>
          <span className="flex items-center gap-2">
            {p.liveUrl && (
              <span className="eyebrow flex items-center gap-1.5 rounded-full border border-accent/40 bg-ink/60 px-2.5 py-1 text-fg backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                {t(ui.projects.live)}
              </span>
            )}
            <span className="eyebrow rounded-full border border-line-2 bg-ink/60 px-2.5 py-1 backdrop-blur">{t(statusLabel[p.status])}</span>
          </span>
        </div>
        <div className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-fg text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} aria-hidden />
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl font-semibold tracking-[-0.03em] md:text-[1.75rem]">{p.name}</h3>
          <span className="eyebrow hidden shrink-0 text-accent sm:block">{t(p.category)}</span>
        </div>
        <span className="eyebrow text-accent sm:hidden">{t(p.category)}</span>
        <p className="max-w-xl text-[0.95rem] leading-relaxed text-mute">{t(p.summary)}</p>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-1.5">
            {p.tech.length ? (
              p.tech.map((s) => (
                <li key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.6875rem] text-mute">
                  {s}
                </li>
              ))
            ) : (
              <li className="font-mono text-[0.6875rem] text-mute/70">{t(ui.projects.stackTbd)}</li>
            )}
          </ul>
          <span className="inline-flex items-center gap-1.5 text-sm text-fg">
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
              {t(ui.projects.view)}
            </span>
            <ArrowUpRight size={14} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}
