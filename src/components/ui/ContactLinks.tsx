import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

/** Email and configured social links. Hidden socials stay hidden until set. */
export function ContactLinks({
  className,
  showEmail = true,
}: {
  className?: string;
  showEmail?: boolean;
}) {
  const links = [
    showEmail
      ? {
          label: "Email",
          display: siteConfig.email,
          href: `mailto:${siteConfig.email}`,
          external: false,
        }
      : null,
    siteConfig.socials.github
      ? {
          label: "GitHub",
          display: "GitHub",
          href: siteConfig.socials.github,
          external: true,
        }
      : null,
    siteConfig.socials.linkedin
      ? {
          label: "LinkedIn",
          display: "LinkedIn",
          href: siteConfig.socials.linkedin,
          external: true,
        }
      : null,
  ].filter(
    (link): link is { label: string; display: string; href: string; external: boolean } =>
      Boolean(link),
  );

  if (links.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink shadow-card transition-colors duration-200 hover:border-ink"
          >
            {link.label === "Email" ? (
              <Mail className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            ) : null}
            {link.display}
            {link.external ? (
              <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            ) : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
