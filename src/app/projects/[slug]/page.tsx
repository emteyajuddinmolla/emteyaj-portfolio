import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FinalCta } from "@/components/home/FinalCta";
import { Badge } from "@/components/ui/Badge";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Button } from "@/components/ui/Button";
import { projects } from "@/content/projects";
import { getAdjacentProjects, getProjectBySlug } from "@/lib/projects";
import { buildPageMetadata } from "@/lib/seo";
import { projectJsonLd } from "@/lib/structured-data";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return buildPageMetadata({
    title: project.seo.title,
    description: project.seo.description,
    path: `/projects/${project.slug}`,
    image: project.thumbnail,
    imageAlt: project.thumbnailAlt,
    imageWidth: 1440,
    imageHeight: 900,
    type: "article",
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const adjacent = getAdjacentProjects(slug);
  const [heroShot, ...moreShots] = project.screenshots;
  const hasLinks = Boolean(project.links.demo || project.links.repo);

  return (
    <>
      <article>
        <header className="relative overflow-hidden border-b border-line">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_70%_85%_at_25%_15%,black_20%,transparent_85%)]"
          />
          <div className="container relative py-12 md:py-16">
            <nav
              aria-label="Breadcrumb"
              className="flex animate-rise-in flex-wrap items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted"
            >
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/projects" className="transition-colors hover:text-ink">
                Projects
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-ink-soft">
                {project.name}
              </span>
            </nav>

            <div className="mt-7 flex animate-rise-in flex-wrap items-center gap-2 [animation-delay:40ms]">
              <Badge>{project.category}</Badge>
              <Badge tone="accent">{project.status}</Badge>
              <span className="ml-1 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
                {project.year}
              </span>
            </div>

            <h1 className="mt-5 max-w-4xl animate-rise-in text-display-lg text-ink [animation-delay:80ms]">
              {project.name}
            </h1>
            <p className="mt-5 max-w-2xl animate-rise-in text-lg leading-relaxed text-ink-soft [animation-delay:120ms] md:text-xl">
              {project.tagline}
            </p>

            <ul
              aria-label="Technologies used"
              className="mt-8 flex animate-rise-in flex-wrap gap-1.5 [animation-delay:160ms]"
            >
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-soft"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </header>

        <div className="container py-12 md:py-16">
          <figure className="reveal rounded-2xl border border-line bg-surface p-2.5 shadow-window md:p-3">
            <BrowserFrame url={`emteyaj.dev/preview/${project.slug}`}>
              <div className="relative aspect-[16/10] overflow-hidden bg-paper">
                <Image
                  src={heroShot.src}
                  alt={heroShot.alt}
                  fill
                  priority
                  sizes="(min-width: 1240px) 1180px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </BrowserFrame>
            <figcaption className="px-2 pb-1 pt-3 text-center text-xs text-muted">
              {heroShot.caption}
            </figcaption>
          </figure>
        </div>

        <div className="container pb-20 md:pb-28">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16 xl:gap-20">
            <div className="min-w-0 space-y-14">
              <section aria-labelledby="overview-heading">
                <p className="eyebrow">01 — Overview</p>
                <h2 id="overview-heading" className="mt-3 text-display-sm text-ink">
                  Project overview
                </h2>
                <div className="case-prose mt-5">
                  <p>{project.overview}</p>
                </div>
              </section>

              <section aria-labelledby="problem-heading">
                <p className="eyebrow">02 — The brief</p>
                <h2 id="problem-heading" className="mt-3 text-display-sm text-ink">
                  Problem &amp; objective
                </h2>
                <div className="case-prose mt-5">
                  <p>{project.problem}</p>
                </div>
              </section>

              <section aria-labelledby="solution-heading">
                <p className="eyebrow">03 — Approach</p>
                <h2 id="solution-heading" className="mt-3 text-display-sm text-ink">
                  Solution
                </h2>
                <div className="case-prose mt-5">
                  <p>{project.solution}</p>
                </div>
              </section>

              <section aria-labelledby="contribution-heading">
                <p className="eyebrow">04 — Role</p>
                <h2 id="contribution-heading" className="mt-3 text-display-sm text-ink">
                  My contribution
                </h2>
                <div className="case-prose mt-5">
                  <p>{project.contribution}</p>
                </div>
              </section>

              <section aria-labelledby="implementation-heading">
                <p className="eyebrow">05 — Implementation</p>
                <h2 id="implementation-heading" className="mt-3 text-display-sm text-ink">
                  How it was built
                </h2>
                <div className="mt-6 space-y-6">
                  <div className="rounded-2xl border border-line bg-surface p-6 shadow-card md:p-7">
                    <h3 className="text-lg font-semibold tracking-tight text-ink">
                      Frontend implementation
                    </h3>
                    <div className="case-prose mt-3">
                      <p>{project.frontend}</p>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-line bg-surface p-6 shadow-card md:p-7">
                    <h3 className="text-lg font-semibold tracking-tight text-ink">
                      Backend implementation
                    </h3>
                    <div className="case-prose mt-3">
                      <p>{project.backend}</p>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-line bg-surface p-6 shadow-card md:p-7">
                    <h3 className="text-lg font-semibold tracking-tight text-ink">
                      Database &amp; integrations
                    </h3>
                    <div className="case-prose mt-3">
                      <p>{project.data}</p>
                    </div>
                  </div>
                </div>
              </section>

              <section aria-labelledby="features-heading">
                <p className="eyebrow">06 — Features</p>
                <h2 id="features-heading" className="mt-3 text-display-sm text-ink">
                  Important features
                </h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <div
                      key={feature.title}
                      className="rounded-xl border border-line bg-surface p-5 shadow-card"
                    >
                      <h3 className="text-base font-semibold tracking-tight text-ink">
                        {feature.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section aria-labelledby="screenshots-heading">
                <p className="eyebrow">07 — Screenshots</p>
                <h2 id="screenshots-heading" className="mt-3 text-display-sm text-ink">
                  Interface details
                </h2>
                <div className="mt-6 space-y-6">
                  {moreShots.length > 0 ? (
                    moreShots.map((shot) => (
                      <figure
                        key={shot.src}
                        className="rounded-2xl border border-line bg-surface p-2.5 shadow-card"
                      >
                        <BrowserFrame url={`emteyaj.dev/preview/${project.slug}`}>
                          <div className="relative aspect-[16/10] overflow-hidden bg-paper">
                            <Image
                              src={shot.src}
                              alt={shot.alt}
                              fill
                              loading="lazy"
                              sizes="(min-width: 1024px) 760px, 100vw"
                              className="object-cover object-top"
                            />
                          </div>
                        </BrowserFrame>
                        <figcaption className="px-2 pb-1 pt-3 text-center text-xs text-muted">
                          {shot.caption}
                        </figcaption>
                      </figure>
                    ))
                  ) : (
                    <p className="text-[0.9375rem] leading-relaxed text-muted">
                      Additional screenshots aren&apos;t available for this concept project yet.
                    </p>
                  )}
                </div>
              </section>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                <p className="eyebrow">At a glance</p>
                <dl className="mt-5 space-y-4">
                  <div>
                    <dt className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                      Category
                    </dt>
                    <dd className="mt-1 text-sm text-ink-soft">{project.category}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                      Type
                    </dt>
                    <dd className="mt-1 text-sm text-ink-soft">{project.status}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                      Year
                    </dt>
                    <dd className="mt-1 text-sm text-ink-soft">{project.year}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                      Scope
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{project.scope}</dd>
                  </div>
                </dl>

                {hasLinks ? (
                  <div className="mt-6 space-y-2 border-t border-line pt-5">
                    {project.links.demo ? (
                      <Button
                        href={project.links.demo}
                        size="sm"
                        className="w-full"
                        arrow
                      >
                        View live demo
                      </Button>
                    ) : null}
                    {project.links.repo ? (
                      <Button
                        href={project.links.repo}
                        variant="secondary"
                        size="sm"
                        className="w-full"
                        arrow
                      >
                        View source code
                      </Button>
                    ) : null}
                  </div>
                ) : (
                  <p className="mt-6 border-t border-line pt-5 text-xs leading-relaxed text-muted">
                    Self-directed concept project — there is no live demo or public repository. The
                    screenshots show the intended interface.
                  </p>
                )}

                <div className="mt-6 border-t border-line pt-5">
                  <p className="text-sm font-medium text-ink">Have a similar project?</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    Tell me what you&apos;re building and I&apos;ll let you know how I can help.
                  </p>
                  <Button href="/contact" size="sm" arrow className="mt-4 w-full">
                    Start a conversation
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {adjacent ? (
          <nav aria-label="More projects" className="border-t border-line bg-surface">
            <div className="container grid gap-4 py-10 sm:grid-cols-2">
              <Link
                href={`/projects/${adjacent.previous.slug}`}
                className="group rounded-2xl border border-line bg-paper p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card"
              >
                <span className="flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                  <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                  Previous project
                </span>
                <p className="mt-2 font-display text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent-deep">
                  {adjacent.previous.name}
                </p>
                <p className="mt-1 text-sm text-muted">{adjacent.previous.category}</p>
              </Link>
              <Link
                href={`/projects/${adjacent.next.slug}`}
                className="group rounded-2xl border border-line bg-paper p-6 text-right transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card"
              >
                <span className="flex items-center justify-end gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                  Next project
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
                <p className="mt-2 font-display text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent-deep">
                  {adjacent.next.name}
                </p>
                <p className="mt-1 text-sm text-muted">{adjacent.next.category}</p>
              </Link>
            </div>
          </nav>
        ) : null}
      </article>

      <FinalCta />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd(project)).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
