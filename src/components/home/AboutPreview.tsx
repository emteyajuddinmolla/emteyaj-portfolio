import { ProfileCard } from "@/components/about/ProfileCard";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/content/site";

export function AboutPreview() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="container py-20 md:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="03 — About"
              title="A developer who cares about the whole product."
              description={siteConfig.positioning}
            />
            <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-ink-soft">
              <p>
                I&apos;m {siteConfig.name}, a full-stack web developer who enjoys working across the
                entire stack — from shaping a clear, responsive interface to designing the database
                and shipping the finished application.
              </p>
              <p>
                I like problems that have to be solved on both sides of the browser: making a flow
                feel simple while the data model and server logic underneath stay solid. Whether
                you&apos;re starting from an idea or improving something that already exists, I
                focus on practical solutions that are easy to use and built to be maintained.
              </p>
            </div>
            <div className="mt-8">
              <Button href="/about" variant="secondary" arrow>
                More about me
              </Button>
            </div>
          </div>

          <ProfileCard />
        </div>
      </div>
    </section>
  );
}
