import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InverseCtaBanner } from "@/components/InverseCtaBanner";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join ClickRise Productions in Noida — roles in video editing, social strategy, web development, and performance marketing.",
};

const openings = [
  {
    role: "Video Editor & Reel Motion Designer",
    type: "Full-time · Noida / Hybrid",
    summary:
      "Craft high-retention 9:16 brand reels, kinetic typography cuts, and ad hooks using Premiere Pro & After Effects.",
  },
  {
    role: "Social Media Strategist & Content Creator",
    type: "Full-time · Noida",
    summary:
      "Own monthly calendars, scripting, shoot direction, and Instagram/LinkedIn growth for Delhi NCR brands.",
  },
  {
    role: "Performance Marketing Specialist",
    type: "Full-time / Retainer · Noida",
    summary:
      "Plan, launch, and optimize Meta Ads, Google Search, and conversion funnels with crisp attribution.",
  },
];

export default function CareersPage() {
  return (
    <main id="main-content" className="bg-background pt-[76px] text-foreground">
      <section className="border-b border-border py-16 sm:py-24">
        <div className="site-container max-w-4xl">
          <p className="site-eyebrow mb-6">
            Careers · {siteConfig.regionLabel}
          </p>
          <h1 className="site-display">
            Build work people{" "}
            <span className="text-accent">remember.</span>
          </h1>
          <p className="site-lead mt-6">
            We&apos;re a tight-knit creative and digital team in Noida who care
            deeply about craft, speed, and measurable client outcomes.
          </p>
        </div>
      </section>

      <section className="site-container py-16 sm:py-20">
        <h2 className="mb-8 text-2xl font-extrabold tracking-tight sm:text-3xl">
          Open Roles
        </h2>
        <div className="space-y-4">
          {openings.map((job) => (
            <div
              key={job.role}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-accent">
                  {job.type}
                </p>
                <h3 className="mt-1 text-xl font-bold text-foreground">
                  {job.role}
                </h3>
                <p className="mt-2 max-w-xl text-sm text-foreground-soft">
                  {job.summary}
                </p>
              </div>
              <a
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                  `Application: ${job.role}`
                )}`}
                className="site-button-primary !min-h-0 !px-5 !py-3 text-xs shrink-0"
              >
                Apply via Email
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted">
          Don&apos;t see your role? Send your portfolio or reel to{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-bold text-accent underline"
          >
            {siteConfig.email}
          </a>{" "}
          or{" "}
          <Link href="/contact" className="font-bold text-foreground underline">
            reach out here
          </Link>
          .
        </p>
      </section>

      <InverseCtaBanner />
    </main>
  );
}
