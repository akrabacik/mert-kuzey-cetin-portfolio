"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/content/ui";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon, Monogram } from "@/components/ui/BrandIcons";
import { scrollToId } from "./SmoothScroll";

const items = [
  ["home", ui.nav.home],
  ["about", ui.nav.about],
  ["experience", ui.nav.experience],
  ["projects", ui.nav.projects],
  ["skills", ui.nav.skills],
  ["contact", ui.nav.contact],
] as const;

export function Nav() {
  const { t, lang, setLang } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // active section tracking
  useEffect(() => {
    if (pathname !== "/") return;
    const els = items.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (pathname === "/" && scrollToId(id)) e.preventDefault();
  };

  const cv = site.cvUrl ? (
    <a
      href={site.cvUrl}
      download
      className="inline-flex h-9 items-center gap-2 rounded-full bg-fg px-4 text-[0.8125rem] font-medium text-ink transition-colors hover:bg-white"
    >
      <Download size={14} aria-hidden /> {t(ui.nav.cv)}
    </a>
  ) : (
    <span
      aria-disabled
      title={t(ui.nav.cvSoon)}
      className="inline-flex h-9 cursor-default items-center gap-2 rounded-full border border-line-2 px-4 text-[0.8125rem] text-mute"
    >
      <Download size={14} aria-hidden /> {t(ui.nav.cvSoon)}
    </span>
  );

  const LangSwitch = ({ className }: { className?: string }) => (
    <div role="group" aria-label="Language" className={cn("flex items-center rounded-full border border-line p-0.5 font-mono text-[0.6875rem]", className)}>
      {(["en", "tr"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "h-7 rounded-full px-2.5 uppercase tracking-wider transition-colors",
            lang === l ? "bg-white/10 text-fg" : "text-mute hover:text-fg",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-fg focus:px-3 focus:py-2 focus:text-ink">
        {t(ui.nav.skip)}
      </a>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-3 z-50 px-3 md:top-5"
      >
        <nav
          aria-label="Primary"
          className={cn(
            "mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 rounded-full border pl-2 pr-2 transition-[background-color,border-color,backdrop-filter] duration-500 md:pl-3",
            scrolled || open ? "border-line bg-ink/70 backdrop-blur-xl" : "border-transparent bg-transparent",
          )}
        >
          <Link href="/" onClick={go("home")} className="flex items-center gap-2.5 rounded-full pr-2" aria-label={`${site.name} — home`}>
            <Monogram className="h-9 w-9" />
            <span className="hidden text-sm font-medium tracking-tight sm:block">{site.name}</span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {items.map(([id, label]) => (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  onClick={go(id)}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[0.8125rem] transition-colors",
                    active === id && pathname === "/" ? "text-fg" : "text-mute hover:text-fg",
                  )}
                >
                  {active === id && pathname === "/" && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/[0.06]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{t(label)}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <LangSwitch className="hidden sm:flex" />
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hidden h-9 w-9 place-items-center rounded-full text-mute transition-colors hover:text-fg md:grid">
              <LinkedInIcon />
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hidden h-9 w-9 place-items-center rounded-full text-mute transition-colors hover:text-fg md:grid">
              <GitHubIcon />
            </a>
            <div className="hidden md:block">{cv}</div>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t(ui.nav.close) : t(ui.nav.menu)}
              className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col bg-ink/95 px-6 pb-8 pt-28 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-1 flex-col gap-1">
              {items.map(([id, label], i) => (
                <motion.li
                  key={id}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link href={`/#${id}`} onClick={go(id)} className="flex items-baseline gap-4 border-b border-line py-4 text-4xl font-semibold tracking-tight">
                    <span className="eyebrow text-accent">0{i + 1}</span>
                    {t(label)}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <LangSwitch />
              <div className="flex items-center gap-2">
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-line">
                  <LinkedInIcon />
                </a>
                <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-full border border-line">
                  <GitHubIcon />
                </a>
                {cv}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
