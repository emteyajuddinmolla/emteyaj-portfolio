import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent_85%)]"
      />
      <div className="container relative flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-muted">
          Error 404
        </p>
        <p className="mt-4 font-display text-[clamp(5rem,18vw,10rem)] font-semibold leading-none tracking-[-0.05em] text-ink">
          404<span className="text-accent">.</span>
        </p>
        <h1 className="mt-4 text-display-sm text-ink">This page took a wrong turn.</h1>
        <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-ink-soft">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back
          to something useful.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" arrow>
            Back to home
          </Button>
          <Button href="/projects" variant="secondary">
            Browse projects
          </Button>
          <Button href="/contact" variant="secondary">
            Contact me
          </Button>
        </div>
      </div>
    </section>
  );
}
