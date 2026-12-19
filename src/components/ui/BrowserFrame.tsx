import { Lock } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function BrowserFrame({
  url,
  children,
  className,
  bodyClassName,
}: {
  url: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-line bg-surface shadow-card",
        className,
      )}
    >
      <div className="flex h-8 items-center gap-2 border-b border-line bg-[#FBFBF9] px-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#E2E1DB]" />
          <span className="h-2 w-2 rounded-full bg-[#E2E1DB]" />
          <span className="h-2 w-2 rounded-full bg-[#E2E1DB]" />
        </div>
        <div className="mx-auto flex max-w-[70%] items-center gap-1.5 truncate rounded-md bg-paper px-2.5 py-1 font-mono text-[10px] text-muted">
          <Lock className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{url}</span>
        </div>
        <div className="w-9" aria-hidden="true" />
      </div>
      <div className={cn("relative", bodyClassName)}>{children}</div>
    </div>
  );
}
