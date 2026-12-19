import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    siteConfig.socials.github ? { label: "GitHub", href: siteConfig.socials.github } : null,
    siteConfig.socials.linkedin ? { label: "LinkedIn", href: siteConfig.socials.linkedin } : null,
  ].filter((social): social is { label: string; href: string } => Boolean(social));

  return (
    <footer className="bg-night text-white">
      <div className="container py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.15fr_1fr]">
          <div className="max-w-xs">
            <Logo tone="light" />
            <p className="mt-4 text-sm leading-relaxed text-white/55">{siteConfig.footerNote}</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-5 inline-block text-sm text-white/80 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
            >
              {siteConfig.email}
            </a>
            {socials.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-4">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div>
            <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-white/35">
              Pages
            </p>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-white/35">
              Services
            </p>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-white/35">
              Start a project
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              Have a website or web application in mind? Tell me what you&apos;re building.
            </p>
            <Button href="/contact" variant="outlineLight" size="sm" arrow className="mt-5">
              Discuss your project
            </Button>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em]">
            Built with Next.js, TypeScript &amp; Tailwind CSS
          </p>
          <a href="#top" className="transition-colors hover:text-white/80">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
