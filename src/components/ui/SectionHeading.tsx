"use client";

import { SplitText } from "./SplitText";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

/** Editorial section header: numbered label on a hairline + large title. */
export function SectionHeading({
  index,
  label,
  title,
  className,
  children,
}: {
  index: string;
  label: string;
  title: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className={cn("grid gap-8 md:grid-cols-12", className)}>
      <Reveal className="md:col-span-3">
        <div className="flex items-center gap-3 border-t border-line pt-4">
          <span className="eyebrow text-accent">{index}</span>
          <span className="eyebrow">{label}</span>
        </div>
      </Reveal>
      <div className="md:col-span-9">
        <SplitText
          as="h2"
          text={title}
          className="text-[clamp(2.25rem,5.6vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-balance"
        />
        {children}
      </div>
    </header>
  );
}
