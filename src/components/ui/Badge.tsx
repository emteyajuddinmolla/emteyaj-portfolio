import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "neutral" | "outline" | "accent" | "success" | "dark";

const tones: Record<BadgeTone, string> = {
  neutral: "bg-paper text-ink-soft border border-line",
  outline: "bg-transparent text-ink-soft border border-line-strong",
  accent: "bg-accent-soft text-accent-deep border border-accent/15",
  success: "bg-success/10 text-success border border-success/15",
  dark: "bg-ink text-white border border-ink",
};

export function Badge({
  children,
  tone = "neutral",
  dot = false,
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em]",
        tones[tone],
        className,
      )}
    >
      {dot ? (
        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
        </span>
      ) : null}
      {children}
    </span>
  );
}
