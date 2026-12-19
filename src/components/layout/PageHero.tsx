import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_70%_85%_at_30%_20%,black_20%,transparent_85%)]"
      />
      <div className="container relative py-16 md:py-24">
        <p className="eyebrow flex animate-rise-in items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl animate-rise-in text-display-lg text-ink [animation-delay:60ms]">
          {title}
        </h1>
        <div className="mt-6 max-w-2xl animate-rise-in text-lg leading-relaxed text-ink-soft [animation-delay:120ms]">
          {description}
        </div>
        {children ? (
          <div className="mt-9 animate-rise-in [animation-delay:180ms]">{children}</div>
        ) : null}
      </div>
    </section>
  );
}
