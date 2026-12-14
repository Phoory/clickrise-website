"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  ChevronDown,
  Code2,
  Megaphone,
  TrendingUp,
} from "lucide-react";
import {
  additionalServices,
  servicesPageShowcases,
} from "@/data/services";
import { siteConfig } from "@/data/site-config";

const showcaseIcons = {
  "web-dev": Code2,
  "social-media": Megaphone,
  "digital-marketing": TrendingUp,
  "photo-video": Camera,
};

const navTabs = [
  ...servicesPageShowcases.map((s) => ({ id: s.id, label: s.navLabel })),
  { id: "more-services", label: "More Services" },
];

export function ServicesClient() {
  const [activeId, setActiveId] = useState<string>("web-dev");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const sections = navTabs
      .map((t) => document.getElementById(t.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: [0, 0.25] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleAccordion = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* Sticky Scroll-Spy Jump Bar */}
      <div className="sticky top-[76px] z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="site-container">
          <div
            className="flex items-center gap-1 overflow-x-auto py-3"
            style={{ scrollbarWidth: "none" }}
          >
            {navTabs.map((tab) => {
              const isActive = activeId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => jumpTo(tab.id)}
                  aria-label={`Jump to ${tab.label} section`}
                  className={`flex-shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-accent text-white"
                      : "text-muted hover:bg-surface hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4 Core Service Showcase Cards */}
      <div className="site-container space-y-12 py-16 lg:py-20">
        {servicesPageShowcases.map((svc) => {
          const Icon =
            showcaseIcons[svc.id as keyof typeof showcaseIcons] ?? Code2;
          const isOpen = Boolean(expanded[svc.accordionId]);

          return (
            <section
              key={svc.id}
              id={svc.id}
              style={{ scrollMarginTop: 145 }}
              className="overflow-hidden rounded-3xl border border-border bg-surface shadow-sm"
            >
              <div className="grid items-start gap-8 p-8 lg:grid-cols-[1fr_260px] lg:p-10">
                <div>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mb-3 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-accent">
                    {svc.eyebrow}
                  </p>
                  <h2 className="text-2xl font-extrabold tracking-[-0.04em] text-foreground sm:text-3xl">
                    {svc.title}
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-foreground-soft sm:text-base">
                    {svc.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {svc.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-foreground-soft"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      href={svc.quoteHref}
                      className="site-button-primary !min-h-0 !px-5 !py-3 text-sm"
                    >
                      Get a Quote
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => toggleAccordion(svc.accordionId)}
                      aria-expanded={isOpen}
                      aria-controls={svc.accordionId}
                      className="flex cursor-pointer items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground-soft transition-colors hover:border-accent hover:text-foreground"
                    >
                      <span>{isOpen ? "Hide Details" : "View Details"}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-accent" : ""
                        }`}
                      />
                    </button>

                    <Link
                      href={svc.detailHref}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] text-accent hover:text-accent-strong"
                    >
                      Full scope &amp; pricing
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right Summary Side Box */}
                <aside className="rounded-2xl border border-border bg-surface-raised p-6">
                  <p className="text-lg font-extrabold tracking-tight text-accent">
                    {svc.summaryTitle}
                  </p>
                  <p className="mt-1 text-sm font-bold text-foreground">
                    {svc.summarySubtitle}
                  </p>
                  <p className="mt-1 text-xs text-muted">{svc.summaryNote}</p>

                  <div className="mt-5 border-t border-border pt-4">
                    <p className="mb-3 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-muted">
                      What&apos;s included
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {svc.includedTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-surface px-2.5 py-1 text-[0.65rem] font-semibold text-foreground-soft"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </aside>
              </div>

              {/* Expandable Accordion Breakdown */}
              <div
                id={svc.accordionId}
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  isOpen ? "max-h-[700px] border-t border-border opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="grid gap-4 bg-background/60 p-8 sm:grid-cols-2 lg:grid-cols-3 lg:p-10">
                  {svc.accordionColumns.map((col) => (
                    <div
                      key={col.heading}
                      className="rounded-2xl border border-border bg-surface p-5"
                    >
                      <h3 className="text-sm font-extrabold text-foreground">
                        {col.heading}
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {col.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-5 text-foreground-soft"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Additional Services */}
      <section
        id="more-services"
        style={{ scrollMarginTop: 145 }}
        className="border-t border-border bg-surface py-20"
      >
        <div className="site-container">
          <p className="site-eyebrow mb-4">More from us</p>
          <h2 className="site-heading mb-10">
            Additional <span className="text-accent">Services.</span>
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {additionalServices.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="site-card group flex flex-col justify-between p-7"
              >
                <div>
                  <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-foreground-soft">
                    {item.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-accent">
                  Get a Quote
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Local Expertise Matrix */}
      <section className="border-t border-border bg-surface-soft py-20">
        <div className="site-container">
          <p className="site-eyebrow mb-4">Local expertise</p>
          <h2 className="site-heading mb-4">
            Serving <span className="text-accent">Delhi NCR.</span>
          </h2>
          <p className="mb-10 max-w-2xl text-sm leading-7 text-foreground-soft">
            Headquartered in Noida, we partner with brands locally across Delhi
            NCR — quick shoots, same-timezone communication, and strategy shaped
            around how NCR buyers search and shop.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.serviceCities.map((city) => (
              <div
                key={city}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <h3 className="text-lg font-bold text-foreground">{city}</h3>
                <ul className="mt-4 space-y-2 text-xs font-medium text-foreground-soft">
                  <li>
                    <Link
                      href="/delhi/website-development"
                      className="hover:text-accent"
                    >
                      Website Development →
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={
                        city === "Noida"
                          ? "/social-media-marketing-agency-noida"
                          : "/delhi/social-media-management"
                      }
                      className="hover:text-accent"
                    >
                      Social Media Marketing →
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/delhi/photo-videography"
                      className="hover:text-accent"
                    >
                      Photo &amp; Video Production →
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/delhi/digital-marketing"
                      className="hover:text-accent"
                    >
                      Digital Marketing →
                    </Link>
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
