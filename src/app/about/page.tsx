import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { InverseCtaBanner } from "@/components/InverseCtaBanner";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Meet ClickRise Productions — a Noida-based creative, web, and performance marketing studio serving ambitious brands across Delhi NCR.",
};

const disciplines = [
  {
    number: "01",
    title: "Digital experiences",
    description:
      "Website strategy, UI design and Next.js / WordPress / Shopify engineering shaped around real buyers.",
    linkLabel: "Web design & development",
    href: "/delhi/website-development",
  },
  {
    number: "02",
    title: "Brand presence",
    description:
      "Social content, reels direction and ongoing community management with a clear, unmistakable point of view.",
    linkLabel: "Social media management",
    href: "/delhi/social-media-management",
  },
  {
    number: "03",
    title: "Visual storytelling",
    description:
      "Photography and vertical films produced in Noida & Delhi NCR to show the quality and craft behind your brand.",
    linkLabel: "Photo & video production",
    href: "/delhi/photo-videography",
  },
  {
    number: "04",
    title: "Digital growth",
    description:
      "Search, Google Ads, Meta campaigns and conversion funnels guided by measurable revenue goals.",
    linkLabel: "Digital marketing",
    href: "/delhi/digital-marketing",
  },
];

const thinkingPrinciples = [
  {
    number: "01",
    title: "Understand before making",
    description:
      "We start with the business, its local Delhi NCR buyers and the conversion problem to solve. Format follows strategy.",
  },
  {
    number: "02",
    title: "Keep the work connected",
    description:
      "A website, a paid ad campaign and an Instagram feed should feel like parts of the same brand — not isolated jobs.",
  },
  {
    number: "03",
    title: "Work collaboratively",
    description:
      "One focused Noida team collaborates closely with founders and brings in specialist production support whenever a campaign scales.",
  },
];

const steps = [
  {
    number: "01",
    title: "Listen",
    description:
      "We learn about your business, audience, priorities and what success actually looks like.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We define the right scope, creative direction, deliverables and timeline before production begins.",
  },
  {
    number: "03",
    title: "Make",
    description:
      "We design, shoot, develop and produce the work, keeping approvals fast and transparent.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We review campaign performance and find practical ways to compound results month after month.",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="bg-background pt-[76px] text-foreground">
      {/* Hero */}
      <section className="border-b border-border py-16 sm:py-24">
        <div className="site-container grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <p className="site-eyebrow mb-6">
              Who we are · {siteConfig.regionLabel}
            </p>
            <h1 className="site-display">
              A creative and digital team for brands{" "}
              <span className="text-accent">moving forward.</span>
            </h1>
          </div>
          <div className="max-w-md lg:justify-self-end">
            <p className="text-base leading-7 text-foreground-soft">
              {siteConfig.brandName} brings strategy, content production and
              digital development together — so the way your brand looks,
              communicates and converts feels connected.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/free-consultation"
                className="site-button-primary !min-h-0 !px-5 !py-3 text-sm"
              >
                Start a conversation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="site-button-secondary !min-h-0 !px-5 !py-3 text-sm"
              >
                Explore our services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="site-container mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs font-semibold text-foreground-soft">
          <span className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-muted">
            One connected partner
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <span>Strategy</span>
            <span className="text-accent">/</span>
            <span>Creative</span>
            <span className="text-accent">/</span>
            <span>Development</span>
            <span className="text-accent">/</span>
            <span>Growth</span>
          </div>
        </div>
      </section>

      {/* Different Disciplines */}
      <section className="border-b border-border bg-surface py-20 lg:py-28">
        <div className="site-container">
          <p className="site-eyebrow mb-5">What we bring together</p>
          <h2 className="site-heading">
            Different disciplines.
            <br />
            <span className="text-accent">One direction.</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-foreground-soft">
            A brand experience is made up of many small moments. We help make
            those moments consistent — from the first vertical scroll to the
            final enquiry.
          </p>

          <div className="mt-12 border-t border-border">
            {disciplines.map((d) => (
              <Link
                key={d.number}
                href={d.href}
                className="group grid gap-4 border-b border-border py-7 transition-colors hover:bg-surface-soft/50 sm:grid-cols-[76px_260px_1fr] sm:items-start sm:gap-6 sm:px-4"
              >
                <span className="text-sm font-black text-accent">
                  {d.number}
                </span>
                <h3 className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent">
                  {d.title}
                </h3>
                <div>
                  <p className="text-sm leading-7 text-foreground-soft">
                    {d.description}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-accent">
                    {d.linkLabel}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky How We Think */}
      <section className="site-container py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[.82fr_1.18fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="site-eyebrow mb-5">How we think</p>
            <h2 className="site-heading">
              Good work starts with{" "}
              <span className="text-accent">good questions.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-foreground-soft">
              We do not begin with a generic template. We begin by understanding
              what needs to change, then build the right response around it.
            </p>
          </div>

          <div className="border-t border-border">
            {thinkingPrinciples.map((item) => (
              <div
                key={item.number}
                className="grid gap-4 border-b border-border py-7 sm:grid-cols-[76px_1fr]"
              >
                <span className="text-sm font-black text-accent">
                  {item.number}
                </span>
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-foreground-soft">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Straightforward Process */}
      <section className="border-y border-border bg-surface py-20 lg:py-24">
        <div className="site-container">
          <p className="site-eyebrow mb-5">A straightforward process</p>
          <h2 className="site-heading mb-12">
            Thoughtful from the{" "}
            <span className="text-accent">first brief.</span>
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.number} className="border-t border-border pt-6">
                <span className="text-xs font-black text-accent">{s.number}</span>
                <h3 className="mt-2 text-xl font-bold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-foreground-soft">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InverseCtaBanner />
    </main>
  );
}
