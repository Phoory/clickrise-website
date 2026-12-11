import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PortfolioReel } from "@/components/PortfolioReel";
import { InverseCtaBanner } from "@/components/InverseCtaBanner";
import { portfolioReels } from "@/data/work";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore short-form brand reels, commercial edits, and digital production work by ClickRise Productions across Noida & Delhi NCR.",
};

export default function WorkPage() {
  return (
    <main id="main-content" className="bg-background pt-[76px] text-foreground">
      <section className="border-b border-border py-16 sm:py-24">
        <div className="site-container grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-end">
          <div>
            <p className="site-eyebrow mb-6">
              Selected work · {siteConfig.brandName}
            </p>
            <h1 className="site-display">
              Video production <span className="text-accent">for brands.</span>
            </h1>
          </div>
          <div className="max-w-lg lg:justify-self-end">
            <p className="text-base leading-7 text-foreground-soft">
              A selection of client reels, studio edits and short-form brand
              content produced in Noida &amp; Delhi NCR.
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Reels auto-play silently as they enter the screen. Tap any video
              or use its sound control to listen.
            </p>
            <Link
              href="/free-consultation"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-colors hover:text-accent-strong"
            >
              Discuss a video project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="site-container py-16 sm:py-24">
        <div className="mb-10 flex items-end justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="site-eyebrow mb-2">Short-form video portfolio</p>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Client reels &amp; brand videos
            </h2>
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
            {portfolioReels.length} selected reels
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {portfolioReels.map((reel) => (
            <PortfolioReel
              key={reel.id}
              src={reel.src}
              title={reel.title}
              category={reel.category}
              description={reel.description}
            />
          ))}
        </div>
      </section>

      <InverseCtaBanner
        eyebrow="Have a video project in mind?"
        headlinePrefix="Let's make something worth"
        headlineAccent="watching."
        lead="Tell us about the product, service or story you want to bring to life through vertical reels or brand films."
        primaryLabel="Start a conversation"
        primaryHref="/free-consultation"
        secondaryLabel="View services"
        secondaryHref="/services"
      />
    </main>
  );
}
