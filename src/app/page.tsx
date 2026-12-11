import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Code2,
  Megaphone,
  TrendingUp,
} from "lucide-react";
import { PortfolioReel } from "@/components/PortfolioReel";
import { InverseCtaBanner } from "@/components/InverseCtaBanner";
import { Hero3DStage } from "@/components/Hero3DStage";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { Reveal3D } from "@/components/Reveal3D";
import { siteConfig } from "@/data/site-config";
import { homepageBentoServices, type BentoServiceCard } from "@/data/services";
import { heroReel, studioIntroReel } from "@/data/work";
import { blogPosts } from "@/data/blog";

const serviceIcons: Record<BentoServiceCard["icon"], typeof Code2> = {
  code: Code2,
  megaphone: Megaphone,
  camera: Camera,
  trending: TrendingUp,
};

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn your business, target buyers in Noida & Delhi NCR, and what is currently blocking enquiries.",
  },
  {
    number: "02",
    title: "Shape the plan",
    description:
      "We align creative direction, website deliverables, channels and measurable priorities before production begins.",
  },
  {
    number: "03",
    title: "Create & launch",
    description:
      "Our connected team shoots the visuals, builds the digital experience, shares it for review and takes it live.",
  },
  {
    number: "04",
    title: "Learn & improve",
    description:
      "We track real leads, watch retention and refine campaigns so every month compounds on the last.",
  },
];

export default function HomePage() {
  const featuredInsights = blogPosts.slice(0, 3);
  const googleHasUrl = Boolean(siteConfig.googleReviews.url.trim());

  return (
    <main id="main-content" className="overflow-hidden bg-background text-foreground">
      {/* Section 1: Hero (Above the Fold + Interactive 3D Stage) */}
      <section className="relative isolate overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-44">
        <div
          aria-hidden="true"
          className="site-hero-glow absolute inset-0 -z-10"
        />
        <div aria-hidden="true" className="hero-3d-grid" />

        <div className="site-container">
          <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-12">
            {/* Left Column */}
            <div className="max-w-3xl">
              <p className="site-eyebrow mb-7">
                Creative + digital partner · {siteConfig.regionLabel}
              </p>

              <h1 className="site-display max-w-[850px]">
                Make your brand <span className="text-accent">impossible</span>{" "}
                to ignore.
              </h1>

              <p className="site-lead mt-8 max-w-[620px]">
                {siteConfig.tagline}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/free-consultation" className="site-button-primary">
                  Start a project
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link href="/services" className="site-button-secondary">
                  Explore what we do
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-border pt-6">
                <span className="text-[0.64rem] font-bold uppercase tracking-[0.16em] text-muted">
                  A connected team for
                </span>
                <span className="text-xs font-semibold text-foreground-soft">
                  Strategy
                </span>
                <span className="h-1 w-1 rounded-full bg-accent" />
                <span className="text-xs font-semibold text-foreground-soft">
                  Creative
                </span>
                <span className="h-1 w-1 rounded-full bg-accent" />
                <span className="text-xs font-semibold text-foreground-soft">
                  Digital
                </span>
              </div>
            </div>

            {/* Right Column: Interactive 3D Showreel Stage */}
            <Hero3DStage reel={heroReel} />
          </div>
        </div>
      </section>

      {/* Section 2: Regional / Market Strip */}
      <section className="border-y border-border bg-surface py-7">
        <div className="site-container flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-muted">
            Working with ambitious businesses across
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-foreground-soft">
            {siteConfig.serviceCities.map((city, idx) => (
              <span key={city} className="inline-flex items-center gap-3">
                {idx > 0 && <span className="text-accent">/</span>}
                <span>{city}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Services Bento Grid ("What we do") with 3D Tilt & Depth */}
      <section className="site-container py-24 lg:py-32">
        <Reveal3D>
          <div className="mb-12 grid gap-7 lg:grid-cols-[1fr_.72fr] lg:items-end">
            <div>
              <p className="site-eyebrow mb-5">What we do</p>
              <h2 className="site-heading">
                Every touchpoint should feel like{" "}
                <span className="text-accent">your brand.</span>
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-foreground-soft lg:justify-self-end lg:text-base">
              We bring the pieces of your online presence into one clear direction
              — from your website and social reels to paid campaigns across Delhi
              NCR.
            </p>
          </div>
        </Reveal3D>

        <div className="grid gap-4 md:grid-cols-2">
          {homepageBentoServices.map((card, idx) => {
            const Icon = serviceIcons[card.icon];
            return (
              <Reveal3D key={card.number} delayMs={idx * 85}>
                <Tilt3DCard maxTilt={6} className="h-full rounded-[1.25rem]">
                  <Link
                    href={card.href}
                    className="site-card preserve-3d group relative flex h-full min-h-[290px] flex-col overflow-hidden p-7 sm:p-9"
                  >
                    <span
                      aria-hidden="true"
                      className="site-outline-number depth-md absolute right-7 top-3 text-7xl font-black tracking-[-0.09em]"
                    >
                      {card.number}
                    </span>

                    <div className="depth-md mb-12 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                      <Icon className="h-5 w-5" />
                    </div>

                    <p className="depth-sm mb-3 text-[0.64rem] font-extrabold uppercase tracking-[0.15em] text-accent">
                      {card.overline}
                    </p>

                    <div className="depth-sm flex items-end justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-extrabold tracking-[-0.05em] text-foreground sm:text-3xl">
                          {card.title}
                        </h3>
                        <p className="mt-3 max-w-[480px] text-sm leading-7 text-foreground-soft">
                          {card.description}
                        </p>
                      </div>
                      <span className="depth-md flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="depth-sm mt-6 flex flex-wrap gap-2">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border px-3 py-1 text-[0.62rem] font-semibold text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                </Tilt3DCard>
              </Reveal3D>
            );
          })}
        </div>
      </section>

      {/* Section 4: About the Studio (+ 3D Tilted Intro Reel) */}
      <section className="border-y border-border bg-surface py-24 lg:py-28">
        <div className="site-container grid items-center gap-12 lg:grid-cols-[1fr_.72fr] lg:gap-20">
          <Reveal3D className="max-w-2xl">
            <p className="site-eyebrow mb-5">About the studio</p>
            <h2 className="site-heading">
              About ClickRise <span className="text-accent">Productions.</span>
            </h2>
            <p className="mt-7 text-base leading-8 text-foreground-soft">
              Based in Noida and serving Delhi NCR, ClickRise Productions brings
              strategy, social media management, visual production, web
              development and digital marketing together inside one connected
              studio.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              From the first shoot concept to the finished conversion funnel, we
              help growing brands build a presence that feels unmistakable,
              consistent and engineered for action.
            </p>
            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-accent transition-colors hover:text-accent-strong"
              >
                Get to know the studio
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal3D>

          <Reveal3D
            delayMs={120}
            className="mx-auto w-full max-w-[340px] lg:justify-self-end"
          >
            <Tilt3DCard maxTilt={6} scale={1.02}>
              <PortfolioReel
                src={studioIntroReel.src}
                title={studioIntroReel.title}
                category={studioIntroReel.category}
                description={studioIntroReel.description}
                showCaption={false}
              />
            </Tilt3DCard>
            <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              {studioIntroReel.title}
            </p>
          </Reveal3D>
        </div>
      </section>

      {/* Section 5: Selected Clients Logo Marquee */}
      <section className="border-y border-border bg-surface-soft py-20">
        <div className="site-container mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="site-eyebrow mb-4">Good work is collaborative</p>
            <h2 className="site-heading">
              Made alongside <span className="text-accent">good people.</span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-sm leading-6 text-foreground-soft">
              Partnering with founders, clinics, retail stores and D2C brands
              across Noida &amp; Delhi NCR.
            </p>
            <Link
              href="/work"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-accent transition-colors hover:text-accent-strong"
            >
              Explore selected work
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="client-logo-marquee">
          <div className="client-logo-marquee-track">
            {[0, 1].map((groupIdx) => (
              <div
                key={groupIdx}
                aria-hidden={groupIdx === 1}
                className="client-logo-marquee-group"
              >
                {siteConfig.clientPartners.map((partner) => (
                  <div key={`${groupIdx}-${partner.id}`} className="site-logo-card">
                    {partner.logoSrc ? (
                      <img src={partner.logoSrc} alt={partner.name} />
                    ) : (
                      <div className="text-center">
                        <p className="text-sm font-extrabold tracking-tight text-[#F4F2EF]">
                          {partner.name}
                        </p>
                        <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-accent">
                          {partner.tagline}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Google Reviews / Social Proof Card (3D Tilt) */}
      <section className="border-y border-border bg-surface py-20 lg:py-24">
        <div className="site-container grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <Reveal3D>
            <p className="site-eyebrow mb-5">Client feedback · Google</p>
            <h2 className="site-heading">
              Good work is better{" "}
              <span className="text-accent">when it&apos;s shared.</span>
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-foreground-soft sm:text-base">
              We&apos;re grateful to the founders and teams across Noida and
              Delhi NCR who trust ClickRise Productions with their digital
              presence, shoots and growth campaigns.
            </p>
          </Reveal3D>

          <Reveal3D delayMs={100}>
            <Tilt3DCard maxTilt={5} className="rounded-3xl">
              <div className="preserve-3d rounded-3xl border border-border bg-background p-7 shadow-[0_18px_56px_rgba(0,0,0,0.06)] sm:p-9">
                <div className="flex flex-wrap items-start justify-between gap-6">
                  <div className="depth-md">
                    <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.18em] text-muted">
                      {siteConfig.brandName} on Google
                    </p>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-6xl font-extrabold leading-none tracking-[-0.075em] text-foreground">
                        {siteConfig.googleReviews.rating}
                      </span>
                      <span className="text-lg font-bold text-muted">
                        / {siteConfig.googleReviews.outOf}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-medium text-muted">
                      {siteConfig.googleReviews.caption}
                    </p>
                  </div>

                  <div className="depth-md text-left sm:text-right">
                    <p
                      aria-label="5 out of 5 stars"
                      className="text-3xl tracking-[0.12em] text-[#E5A62B]"
                    >
                      ★★★★★
                    </p>
                    <p className="mt-2 text-xs font-semibold text-muted">
                      Google customer rating
                    </p>
                  </div>
                </div>

                <div className="depth-sm mt-7 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-5 text-muted">
                    {siteConfig.googleReviews.helperText}
                  </p>
                  {googleHasUrl ? (
                    <a
                      href={siteConfig.googleReviews.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="site-button-primary !min-h-0 !px-5 !py-3 text-xs shrink-0"
                    >
                      {siteConfig.googleReviews.ctaLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      href="/free-consultation"
                      className="site-button-primary !min-h-0 !px-5 !py-3 text-xs shrink-0"
                    >
                      Book a strategy call
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </Tilt3DCard>
          </Reveal3D>
        </div>
      </section>

      {/* Section 7: Sticky Process Section ("How we work") */}
      <section className="site-container py-24 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[.82fr_1.18fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="site-eyebrow mb-5">How we work</p>
            <h2 className="site-heading">
              Clear thinking.
              <br />
              <span className="text-accent">Considered making.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-foreground-soft">
              Good creative work starts with understanding the business behind
              the brief. We keep the process collaborative, transparent and
              focused on real conversions.
            </p>
            <div className="mt-7">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-accent transition-colors hover:text-accent-strong"
              >
                Get to know the studio
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="border-t border-border">
            {processSteps.map((step, idx) => (
              <Reveal3D key={step.number} delayMs={idx * 70}>
                <div className="grid gap-4 border-b border-border py-7 sm:grid-cols-[76px_1fr] sm:gap-6 sm:py-9">
                  <span className="text-sm font-black tracking-tight text-accent">
                    {step.number}
                  </span>
                  <div className="grid gap-3 sm:grid-cols-[.7fr_1fr] sm:items-start">
                    <h3 className="text-2xl font-bold tracking-[-0.045em] text-foreground">
                      {step.title}
                    </h3>
                    <p className="max-w-md text-sm leading-7 text-foreground-soft">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Insights / Blog Preview Grid (3D Unfold + Tilt) */}
      <section className="border-y border-border bg-surface py-24 lg:py-28">
        <div className="site-container">
          <Reveal3D>
            <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="site-eyebrow mb-5">Ideas worth sharing</p>
                <h2 className="site-heading">
                  Useful thinking for{" "}
                  <span className="text-accent">what&apos;s next.</span>
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold text-accent transition-colors hover:text-accent-strong"
              >
                Explore all insights
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal3D>

          <div className="grid gap-5 md:grid-cols-3">
            {featuredInsights.map((post, idx) => (
              <Reveal3D key={post.slug} delayMs={idx * 90}>
                <Tilt3DCard maxTilt={6} className="h-full rounded-2xl">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="preserve-3d group block h-full overflow-hidden rounded-2xl border border-border bg-background transition-all duration-300 hover:border-accent/50"
                  >
                    <div className="relative flex aspect-[1.55] items-end justify-between bg-surface-soft p-6">
                      <span className="depth-md text-5xl font-black tracking-[-0.08em] text-accent/30">
                        {post.number}
                      </span>
                      <span className="depth-sm text-[0.58rem] font-bold uppercase tracking-[0.16em] text-accent/75">
                        ClickRise insight
                      </span>
                    </div>

                    <div className="depth-sm p-6">
                      <div className="flex items-center justify-between gap-2 text-[0.64rem] font-bold uppercase tracking-[0.13em]">
                        <span className="text-accent">{post.category}</span>
                        <span className="text-muted">{post.date}</span>
                      </div>
                      <h3 className="mt-3 line-clamp-2 text-xl font-bold tracking-[-0.03em] text-foreground transition-colors group-hover:text-accent">
                        {post.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-foreground-soft">
                        {post.excerpt}
                      </p>
                      <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-foreground transition-colors group-hover:text-accent">
                        Read article
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </p>
                    </div>
                  </Link>
                </Tilt3DCard>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: High-Contrast Inverse CTA Banner */}
      <InverseCtaBanner />
    </main>
  );
}
