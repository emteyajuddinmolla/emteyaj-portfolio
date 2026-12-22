import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/content/site";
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
        "inline-flex items-center gap-2 font-display text-[1.4rem] font-semibold tracking-[-0.04em]",
        tone === "dark" ? "text-ink" : "text-white",
        className,
      )}
    >
      <Image
        src={siteConfig.portrait}
        alt=""
        width={64}
        height={64}
        sizes="32px"
        className={cn(
          "h-8 w-8 shrink-0 rounded-full object-cover ring-1",
          tone === "dark" ? "ring-line" : "ring-white/25",
        )}
      />
      <span className="inline-flex items-baseline">
        emteyaj
        <span className="ml-0.5 text-accent" aria-hidden="true">
          .
        </span>
      </span>
    </Link>
  );
}
