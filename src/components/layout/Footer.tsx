"use client";

import { ArrowUp } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/content/ui";
import { site } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { scrollToId } from "./SmoothScroll";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="container-x flex flex-col gap-10 py-12 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium tracking-tight">
            {site.name} © {site.year}
          </p>
          <p className="max-w-sm text-sm text-mute">{t(ui.footer.tagline)}</p>
        </div>
        <div className="flex items-center gap-2">
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-line text-mute transition-colors hover:text-fg">
            <LinkedInIcon />
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-full border border-line text-mute transition-colors hover:text-fg">
            <GitHubIcon />
          </a>
          <a
            href="/#home"
            onClick={(e) => {
              if (location.pathname === "/" && scrollToId("home")) e.preventDefault();
            }}
            className="ml-2 inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-sm text-mute transition-colors hover:text-fg"
          >
            <ArrowUp size={14} aria-hidden /> {t(ui.footer.top)}
          </a>
        </div>
      </div>
    </footer>
  );
}
