import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col justify-center pt-32">
      <p className="eyebrow text-accent">404</p>
      <h1 className="mt-6 text-[clamp(3rem,10vw,9rem)] font-semibold leading-[0.9] tracking-[-0.05em]">Lost signal.</h1>
      <Link href="/" className="mt-10 inline-flex w-fit items-center rounded-full bg-fg px-6 py-3 text-sm font-medium text-ink">
        Back home
      </Link>
    </section>
  );
}
