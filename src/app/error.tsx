"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-muted">
        Something went wrong
      </p>
      <h1 className="mt-4 text-display-sm text-ink">An unexpected error occurred.</h1>
      <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-ink-soft">
        The page couldn&apos;t be displayed. Try again, or head back to the home page.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Try again
        </Button>
        <Button href="/" variant="secondary">
          Back to home
        </Button>
      </div>
    </section>
  );
}
