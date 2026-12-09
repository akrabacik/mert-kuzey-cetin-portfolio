"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/content/ui";
import { site } from "@/content/site";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

type State = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const { t } = useLang();
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get("_gotcha") || "")) return; // honeypot
    if (!site.contactFormEndpoint) {
      // No endpoint configured: hand off to the visitor's mail client.
      const subject = encodeURIComponent(`Portfolio — ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      return;
    }
    setState("sending");
    try {
      const res = await fetch(site.contactFormEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  }

  const field =
    "peer w-full border-0 border-b border-line bg-transparent px-0 pb-3 pt-6 text-lg text-fg placeholder-transparent outline-none transition-colors focus:border-accent focus-visible:outline-none";
  const label =
    "pointer-events-none absolute left-0 top-0 eyebrow transition-colors peer-focus:text-accent";

  const links = [
    { href: `mailto:${site.email}`, label: site.email, icon: <Mail size={16} aria-hidden />, k: t(ui.contact.email) },
    { href: site.linkedin, label: "linkedin.com/in/mertkuzeycetin", icon: <LinkedInIcon />, k: "LinkedIn", ext: true },
    { href: site.github, label: site.github.replace("https://", ""), icon: <GitHubIcon />, k: "GitHub", ext: true },
  ];

  return (
    <section id="contact" className="relative z-10 border-t border-line py-28 md:py-40">
      <div className="container-x">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="eyebrow text-accent">07</span>
            <span className="eyebrow">{t(ui.contact.label)}</span>
          </div>
        </Reveal>
        <SplitText
          as="h2"
          text={t(ui.contact.title)}
          className="mt-8 max-w-[16ch] text-[clamp(2.75rem,8vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.045em]"
        />

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="max-w-md text-lg leading-relaxed text-mute">{t(ui.contact.body)}</p>
            </Reveal>
            <ul className="mt-12">
              {links.map((l, i) => (
                <Reveal as="li" key={l.k} delay={i * 0.06}>
                  <a
                    href={l.href}
                    {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center justify-between gap-4 border-t border-line py-5"
                  >
                    <span className="flex items-center gap-4">
                      <span className="text-mute transition-colors group-hover:text-accent">{l.icon}</span>
                      <span>
                        <span className="eyebrow block">{l.k}</span>
                        <span className="mt-1 block break-all text-fg">{l.label}</span>
                      </span>
                    </span>
                    <ArrowUpRight size={18} className="shrink-0 text-mute transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden />
                  </a>
                </Reveal>
              ))}
              <Reveal as="li" delay={0.2} className="flex items-center gap-4 border-y border-line py-5">
                <MapPin size={16} className="text-mute" aria-hidden />
                <span>
                  <span className="eyebrow block">{t(ui.contact.location)}</span>
                  <span className="mt-1 block">{t(site.location)}</span>
                </span>
              </Reveal>
            </ul>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <form onSubmit={onSubmit} className="rounded-[var(--radius-lg)] border border-line bg-ink-2/60 p-6 md:p-10" noValidate={false}>
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <div className="grid gap-8">
                <div className="relative">
                  <input id="name" name="name" required autoComplete="name" placeholder=" " className={field} />
                  <label htmlFor="name" className={label}>{t(ui.contact.name)}</label>
                </div>
                <div className="relative">
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder=" " className={field} />
                  <label htmlFor="email" className={label}>{t(ui.contact.email)}</label>
                </div>
                <div className="relative">
                  <textarea id="message" name="message" required rows={5} placeholder=" " className={`${field} resize-none`} />
                  <label htmlFor="message" className={label}>{t(ui.contact.message)}</label>
                </div>
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-mute" aria-live="polite">
                  {state === "sent" ? t(ui.contact.sent) : state === "error" ? t(ui.contact.error) : !site.contactFormEndpoint ? t(ui.contact.mailtoNote) : ""}
                </p>
                <Magnetic>
                  <button
                    type="submit"
                    disabled={state === "sending"}
                    className="group inline-flex h-12 items-center gap-3 rounded-full bg-fg px-6 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-white disabled:opacity-60"
                  >
                    {state === "sending" ? t(ui.contact.sending) : t(ui.contact.send)}
                    <Send size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </button>
                </Magnetic>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
