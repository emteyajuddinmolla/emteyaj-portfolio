import Image from "next/image";
import { siteConfig } from "@/content/site";

/** Compact profile facts card used on the home and about pages. */
export function ProfileCard() {
  const { availability } = siteConfig;

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[2rem] bg-grid opacity-60 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black_35%,transparent_100%)]"
      />
      <div className="rounded-2xl border border-line bg-surface p-6 shadow-card md:p-8">
        <div className="flex items-center gap-4">
          <Image
            src={siteConfig.portrait}
            alt={`Portrait of ${siteConfig.name}`}
            width={160}
            height={160}
            sizes="80px"
            className="h-20 w-20 shrink-0 rounded-2xl bg-paper object-cover ring-1 ring-line"
          />
          <div>
            <p className="font-display text-xl font-semibold tracking-tight text-ink">
              {siteConfig.name}
            </p>
            <p className="mt-0.5 text-sm text-muted">{siteConfig.role}</p>
          </div>
        </div>

        <dl className="mt-8 divide-y divide-line border-t border-line">
          <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
            <dt className="pt-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
              Focus
            </dt>
            <dd className="text-sm leading-relaxed text-ink-soft">
              Full-stack web development — frontend, backend, databases and deployment.
            </dd>
          </div>
          <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
            <dt className="pt-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
              Working with
            </dt>
            <dd className="text-sm leading-relaxed text-ink-soft">
              Businesses, startups, entrepreneurs and agencies.
            </dd>
          </div>
          <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
            <dt className="pt-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
              Approach
            </dt>
            <dd className="text-sm leading-relaxed text-ink-soft">
              Clear scope, thoughtful design and code that stays maintainable.
            </dd>
          </div>
          <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
            <dt className="pt-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
              Location
            </dt>
            <dd className="text-sm leading-relaxed text-ink-soft">{siteConfig.location}</dd>
          </div>
          <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
            <dt className="pt-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
              Status
            </dt>
            <dd className="flex items-center gap-2 text-sm font-medium text-ink-soft">
              {availability.available ? (
                <>
                  <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
                  {availability.label}
                </>
              ) : (
                "Not taking new projects right now"
              )}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
