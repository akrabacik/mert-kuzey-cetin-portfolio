import Link from "next/link";
import { cn } from "@/lib/utils";
import { Magnetic } from "./Magnetic";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  external?: boolean;
  magnetic?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

export function Button({ href, children, variant = "primary", className, external, magnetic = true, ...rest }: Props) {
  const cls = cn(
    "group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-full px-6 text-[0.9375rem] font-medium tracking-tight transition-colors duration-300",
    variant === "primary"
      ? "bg-fg text-ink hover:bg-white"
      : "border border-line-2 text-fg hover:border-fg/40 hover:bg-white/[0.03]",
    className,
  );
  const inner = external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
  return magnetic ? <Magnetic>{inner}</Magnetic> : inner;
}
