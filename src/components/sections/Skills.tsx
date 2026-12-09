"use client";

import {
  AppWindow, Atom, AudioLines, Bot, Building2, CalendarRange, Clapperboard, Database, FileBarChart, Filter,
  FolderTree, GitBranch, KanbanSquare, LayoutDashboard, MessageSquare, RefreshCcw, ScanSearch, Sheet, Sparkles,
  TextCursorInput, Triangle, Users, Workflow, Zap, type LucideIcon,
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/content/ui";
import { skillGroups } from "@/content/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const icons: Record<string, LucideIcon> = {
  AppWindow, Atom, AudioLines, Bot, Building2, CalendarRange, Clapperboard, Database, FileBarChart, Filter,
  FolderTree, GitBranch, KanbanSquare, LayoutDashboard, MessageSquare, RefreshCcw, ScanSearch, Sheet, Sparkles,
  TextCursorInput, Triangle, Users, Workflow, Zap,
};

export function Skills() {
  const { t, lang } = useLang();
  return (
    <section id="skills" className="relative z-10 border-t border-line py-28 md:py-40">
      <div className="container-x">
        <SectionHeading index="04" label={t(ui.skills.label)} title={t(ui.skills.title)} />

        <div className="mt-16 grid border-l border-t border-line md:mt-24 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.id} delay={gi * 0.08} className="group/col relative border-b border-r border-line p-6 md:p-8">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(400px_circle_at_50%_0%,rgba(83,122,255,0.07),transparent_70%)] opacity-0 transition-opacity duration-700 group-hover/col:opacity-100" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-accent">0{gi + 1}</span>
                  <span className="eyebrow">{g.items.length}</span>
                </div>
                <h3 className="mt-10 text-2xl font-semibold tracking-[-0.03em]">{t(g.title)}</h3>
                <p className="mt-2 text-sm text-mute">{t(g.blurb)}</p>
                <ul className="mt-8">
                  {g.items.map((s) => {
                    const Icon = icons[s.icon] ?? Sparkles;
                    return (
                      <li key={s.name} className="group flex items-center gap-3 border-t border-line py-3 text-[0.95rem] text-fg/85 transition-colors hover:text-fg">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[var(--radius-sm)] border border-line text-mute transition-all duration-300 group-hover:border-accent/50 group-hover:text-accent">
                          <Icon size={15} strokeWidth={1.6} aria-hidden />
                        </span>
                        <span className="transition-transform duration-300 group-hover:translate-x-0.5">{lang === "tr" && s.tr ? s.tr : s.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
