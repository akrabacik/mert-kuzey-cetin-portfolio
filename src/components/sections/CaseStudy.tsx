"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ImageIcon } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/content/ui";
import { getProject, projects, statusLabel } from "@/content/projects";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";

export function CaseStudy({ slug }: { slug: string }) {
  const { t } = useLang();
  const p = getProject(slug)!;
  const cs = p.caseStudy;
  const idx = projects.findIndex((x) => x.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  const Block = ({ n, title, children }: { n: string; title: string; children: React.ReactNode }) => (
    <Reveal className="grid gap-6 border-t border-line py-12 md:grid-cols-12 md:py-16">
      <div className="flex items-center gap-3 self-start md:col-span-4">
        <span className="eyebrow text-accent">{n}</span>
        <h2 className="eyebrow">{title}</h2>
      </div>
      <div className="md:col-span-8">{children}</div>
    </Reveal>
  );

  return (
    <article className="pb-24">
      <header className="container-x pt-32 md:pt-40">
        <Link href="/#projects" className="eyebrow inline-flex items-center gap-2 transition-colors hover:text-fg">
          <ArrowLeft size={14} aria-hidden /> {t(ui.caseStudy.back)}
        </Link>
        <div className="mt-12 flex items-center gap-4">
          <span className="eyebrow text-accent">{p.index}</span>
          <span className="eyebrow">{t(p.category)}</span>
        </div>
        <SplitText
          as="h1"
          animateOnMount
          delay={0.1}
          text={p.name}
          className="mt-6 max-w-[18ch] text-[clamp(2.75rem,8vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.045em]"
        />
        <Reveal delay={0.3}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mute md:text-xl">{t(p.summary)}</p>
          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-fg px-6 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              {t(ui.projects.live)}
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          )}
        </Reveal>

        <Reveal delay={0.4} className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-4">
          {[
            [t(ui.caseStudy.status), t(statusLabel[p.status])],
            [t(ui.caseStudy.category), t(p.category)],
            [t(ui.caseStudy.role), t(cs.role)],
            [t(ui.caseStudy.stack), p.tech.length ? p.tech.join(", ") : t(ui.projects.stackTbd)],
          ].map(([k, v]) => (
            <div key={k} className="bg-ink p-5">
              <p className="eyebrow">{k}</p>
              <p className="mt-2 text-sm leading-snug">{v}</p>
            </div>
          ))}
        </Reveal>
      </header>

      <Reveal delay={0.2} className="container-x mt-16">
        <ProjectCover project={p} priority className="aspect-[16/8] rounded-[var(--radius-lg)] border border-line" />
      </Reveal>

      <div className="container-x mt-16">
        <Block n="01" title={t(ui.caseStudy.overview)}>
          <p className="text-[clamp(1.25rem,2vw,1.75rem)] leading-snug tracking-[-0.02em]">{t(cs.overview)}</p>
        </Block>
        <Block n="02" title={t(ui.caseStudy.problem)}>
          <p className="text-lg leading-relaxed text-fg/85">{t(cs.problem)}</p>
        </Block>
        <Block n="03" title={t(ui.caseStudy.solution)}>
          <p className="text-lg leading-relaxed text-fg/85">{t(cs.solution)}</p>
        </Block>
        <Block n="04" title={t(ui.caseStudy.role)}>
          <p className="text-lg leading-relaxed text-fg/85">{t(cs.role)}</p>
        </Block>
        <Block n="05" title={t(ui.caseStudy.stack)}>
          {p.tech.length ? (
            <ul className="flex flex-wrap gap-2">
              {p.tech.map((s) => (
                <li key={s} className="rounded-full border border-line-2 px-3.5 py-1.5 font-mono text-xs">
                  {s}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-mute">{t(ui.projects.stackTbd)}</p>
          )}
        </Block>
        <Block n="06" title={t(ui.caseStudy.process)}>
          <ol className="space-y-0">
            {cs.process.map((s, i) => (
              <li key={i} className="flex gap-5 border-b border-line py-4 last:border-0">
                <span className="eyebrow pt-1 text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-fg/85">{t(s)}</span>
              </li>
            ))}
          </ol>
        </Block>
        <Block n="07" title={t(ui.caseStudy.screenshots)}>
          <div className="grid gap-4 sm:grid-cols-2">
            {cs.screenshots.length
              ? cs.screenshots.map((s) => (
                  <div key={s.src} className={`relative overflow-hidden rounded-[var(--radius-md)] border border-line ${cs.screenshots.length === 1 ? "aspect-[1600/728] sm:col-span-2" : "aspect-[16/10]"}`}>
                    <Image src={s.src} alt={t(s.alt)} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover object-left-top" />
                  </div>
                ))
              : [0, 1].map((i) => (
                  <div key={i} className="grid aspect-[16/10] place-items-center rounded-[var(--radius-md)] border border-dashed border-line-2 bg-ink-2/50">
                    <span className="flex items-center gap-2 text-sm text-mute">
                      <ImageIcon size={16} aria-hidden /> {t(ui.caseStudy.screenshotSoon)}
                    </span>
                  </div>
                ))}
          </div>
        </Block>
        <Block n="08" title={t(ui.caseStudy.results)}>
          {cs.results.length ? (
            <ul className="space-y-3">
              {cs.results.map((r, i) => (
                <li key={i} className="text-lg">{t(r)}</li>
              ))}
            </ul>
          ) : (
            <p className="text-mute">{t(ui.caseStudy.resultsPending)}</p>
          )}
        </Block>
        <Block n="09" title={t(ui.caseStudy.future)}>
          <ul className="space-y-3">
            {cs.future.map((f, i) => (
              <li key={i} className="flex gap-3 text-fg/85">
                <span className="text-accent">→</span> {t(f)}
              </li>
            ))}
          </ul>
        </Block>
        <p className="border-t border-line pt-8 text-xs text-mute">{t(ui.caseStudy.confidentiality)}</p>
      </div>

      <Link href={`/projects/${next.slug}`} className="group container-x mt-24 block">
        <div className="border-t border-line pt-10">
          <p className="eyebrow">{t(ui.caseStudy.next)}</p>
          <div className="mt-4 flex items-center justify-between gap-6">
            <span className="text-[clamp(2rem,6vw,5rem)] font-semibold leading-none tracking-[-0.04em] transition-colors group-hover:text-accent">{next.name}</span>
            <ArrowRight className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:translate-x-2" aria-hidden />
          </div>
        </div>
      </Link>
    </article>
  );
}
