import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InverseCtaBanner } from "@/components/InverseCtaBanner";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { Reveal3D } from "@/components/Reveal3D";
import { workProjects } from "@/data/work";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore creative campaigns, brand visuals, websites, and growth projects by ClickRise Productions across Noida & Delhi NCR.",
};

export default function WorkPage() {
  return (
    <main id="main-content" className="bg-background pt-[76px] text-foreground">
      <section className="relative overflow-hidden border-b border-border py-16 sm:py-24">
        <div aria-hidden="true" className="hero-3d-grid" />
        <div className="site-container grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-end">
          <div>
            <p className="site-eyebrow mb-6">
              Selected work · {siteConfig.brandName}
            </p>
            <h1 className="site-display">
              Creative work <span className="text-accent">for brands.</span>
            </h1>
          </div>
          <div className="max-w-lg lg:justify-self-end">
            <p className="text-base leading-7 text-foreground-soft">
              A curated overview of brand production, social media systems,
              high-speed websites, and growth campaigns delivered across Noida
              and Delhi NCR.
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Every engagement connects strategy, visual craft, and conversion
              tracking under one roof.
            </p>
            <Link
              href="/free-consultation"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-colors hover:text-accent-strong"
            >
              Discuss a project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="site-container py-16 sm:py-24">
        <div className="mb-10 flex items-end justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="site-eyebrow mb-2">Portfolio &amp; case studies</p>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Selected brand engagements
            </h2>
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
            {workProjects.length} featured projects
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {workProjects.map((project, idx) => (
            <Reveal3D key={project.id} delayMs={(idx % 4) * 70}>
              <Tilt3DCard maxTilt={7} className="h-full rounded-[1.25rem]">
                <Link
                  href="/free-consultation"
                  className="site-card preserve-3d group relative flex h-full flex-col justify-between overflow-hidden p-6 sm:p-7"
                >
                  <div className="preserve-3d">
                    <div className="relative mb-6 flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface-soft p-4">
                      <span
                        aria-hidden="true"
                        className="site-outline-number depth-md text-5xl font-black tracking-[-0.08em]"
                      >
                        {project.number}
                      </span>
                      <div className="depth-sm flex items-center justify-between gap-2">
                        <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.15em] text-accent">
                          {project.format}
                        </span>
                        <span className="depth-md flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>

                    <p className="depth-sm text-[0.65rem] font-extrabold uppercase tracking-[0.15em] text-accent">
                      {project.category}
                    </p>
                    <h3 className="depth-sm mt-2 text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-accent">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-foreground-soft">
                      {project.description}
                    </p>
                  </div>

                  <div className="depth-sm mt-6 flex flex-wrap gap-1.5 border-t border-border pt-4">
                    {project.deliverables.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border px-2.5 py-1 text-[0.62rem] font-semibold text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>
      </section>

      <InverseCtaBanner
        eyebrow="Have a project in mind?"
        headlinePrefix="Let's make something worth"
        headlineAccent="noticing."
        lead="Tell us about the product, service or story you want to bring to life across web, social, or commercial production."
        primaryLabel="Start a conversation"
        primaryHref="/free-consultation"
        secondaryLabel="View services"
        secondaryHref="/services"
      />
    </main>
  );
}
