import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  tone = "dark",
  className,
  onClick,
}: {
  tone?: "dark" | "light";
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Emteyaj Uddin Molla — home"
      className={cn(
        "inline-flex items-baseline font-display text-[1.4rem] font-semibold tracking-[-0.04em]",
        tone === "dark" ? "text-ink" : "text-white",
        className,
      )}
    >
      emteyaj
      <span className="ml-0.5 text-accent" aria-hidden="true">
        .
      </span>
    </Link>
  );
}
