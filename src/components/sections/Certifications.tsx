"use client";

import { ArrowUpRight, Award } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/content/ui";
import { certifications } from "@/content/certifications";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** Hidden until real certifications are added to content/certifications.ts */
export function Certifications() {
  const { t } = useLang();
  if (certifications.length === 0) return null;
  return (
    <section id="certifications" className="relative z-10 border-t border-line py-28 md:py-36">
      <div className="container-x">
        <SectionHeading index="05" label={t(ui.certs.label)} title={t(ui.certs.title)} />
        <ul className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal as="li" key={c.name} delay={i * 0.05} className="flex h-full flex-col gap-6 bg-ink p-6">
                <div className="flex items-center justify-between">
                  <Award size={18} className="text-accent" aria-hidden />
                  {c.date && <span className="eyebrow">{c.date}</span>}
                </div>
                <div>
                  <p className="eyebrow">{c.issuer}</p>
                  <h3 className="mt-2 text-lg font-medium tracking-tight">{c.name}</h3>
                </div>
                {c.credentialUrl && (
                  <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1 text-sm text-mute hover:text-fg">
                    {t(ui.certs.view)} <ArrowUpRight size={14} aria-hidden />
                  </a>
                )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
