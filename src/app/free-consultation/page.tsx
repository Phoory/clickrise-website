import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  Compass,
  Lightbulb,
  LineChart,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ConsultationFormClient } from "@/components/ConsultationFormClient";
import { dropdownServiceLinks } from "@/data/services";
import { getWhatsAppUrl, siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Free Strategy Session",
  description:
    "Book a free 30-minute strategy call with ClickRise Productions in Noida & Delhi NCR for websites, social media, and digital growth.",
};

const callBenefits = [
  {
    icon: LineChart,
    title: "Free Audit",
    description:
      "We review your current social media, website speed, or ad account and spot the fastest wins.",
  },
  {
    icon: Compass,
    title: "Custom Strategy",
    description:
      "A tailored action plan built around your specific business, audience, and Delhi NCR market.",
  },
  {
    icon: Lightbulb,
    title: "Competitor Insights",
    description:
      "See how top brands in your category convert attention and where you can outperform them.",
  },
  {
    icon: ShieldCheck,
    title: "Honest Advice",
    description:
      "No hard sell — clear, actionable recommendations you can use right away.",
  },
];

const nextSteps = [
  {
    num: "1",
    title: "Fill the form",
    text: "Takes 2 minutes. Tell us about your business and what help you need.",
  },
  {
    num: "2",
    title: "We call you",
    text: "Our Noida team reviews your brief and coordinates your 30-minute session.",
  },
  {
    num: "3",
    title: "Get your plan",
    text: "Walk away with a clear, custom strategy you can put to work from day one.",
  },
];

const faqs = [
  {
    q: "Is this really free?",
    a: "Yes — 100% free, no credit card, no obligation. We offer this because we believe in proving value before asking for commitment.",
  },
  {
    q: "How long is the strategy session?",
    a: "30 minutes via phone or video call, whichever you prefer. Focused, practical, and tailored to your brand.",
  },
  {
    q: "Do I have to become a client after the call?",
    a: "Not at all. There is zero pressure — many founders take our roadmap and execute parts internally.",
  },
  {
    q: "Which cities do you serve?",
    a: `We are based in ${siteConfig.city} and serve ${siteConfig.serviceCities.join(", ")} on-location as well as clients remotely across India.`,
  },
];

export default function FreeConsultationPage() {
  return (
    <main id="main-content" className="bg-background pt-[76px] text-foreground">
      {/* Centered Hero */}
      <section className="border-b border-border py-16 text-center sm:py-24">
        <div className="site-container max-w-4xl">
          <span className="inline-flex items-center rounded-full border border-accent/25 bg-accent-soft px-4 py-1.5 text-xs font-bold text-accent">
            Free strategy session · No obligation
          </span>
          <h1 className="site-heading mt-6">
            Get a FREE Digital Growth{" "}
            <span className="text-accent">Strategy Session</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-foreground-soft">
            Book a free 30-minute call with our {siteConfig.city} experts. Walk
            away with a custom action plan across web, reels, and growth — zero
            obligation.
          </p>
          <p className="mt-3 text-xs font-medium text-muted">
            Serving {siteConfig.serviceCities.join(" · ")}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-foreground-soft">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              100% Free — No Hidden Costs
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              No Obligation to Buy
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              Quick Follow-up Within 24h
            </span>
          </div>
        </div>
      </section>

      {/* What You'll Get */}
      <section className="site-container py-16 sm:py-20">
        <h2 className="text-center text-2xl font-extrabold tracking-tight sm:text-3xl">
          What You&apos;ll Get on the Call
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {callBenefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="rounded-2xl border border-border bg-surface p-6 text-center shadow-sm"
              >
                <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground">
                  {b.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-muted">
                  {b.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Split Booking Form & Checklist */}
      <section className="border-y border-border bg-surface-soft py-16 sm:py-20">
        <div className="site-container grid gap-10 lg:grid-cols-[1.08fr_.92fr] lg:items-start">
          <ConsultationFormClient />

          <div className="space-y-6">
            <div className="rounded-3xl border border-border bg-surface p-7">
              <h3 className="text-xl font-bold text-foreground">
                Is This For You?
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-foreground-soft">
                {[
                  "Small & medium businesses in Noida / Delhi NCR wanting predictable leads",
                  "Brands spending on ads or reels without seeing measurable ROI",
                  "Businesses posting inconsistently without a visual or conversion system",
                  "Founders who want a fast website that turns visitors into WhatsApp/form leads",
                  "Teams who tried agencies before and want clear communication",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-border bg-surface p-7">
              <p className="text-sm font-bold text-foreground">
                Prefer to reach us directly?
              </p>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href={getWhatsAppUrl(
                    "Hi ClickRise Productions! I'd like to book a free 30-minute strategy session."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-accent/40 bg-[#141417] px-5 py-3 text-sm font-bold text-white transition-colors hover:border-accent hover:bg-accent"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
                  Book via WhatsApp
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <Phone className="h-4 w-4 text-accent" />
                  Call: {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Happens Next */}
      <section className="site-container py-16 sm:py-20">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            What Happens Next
          </h2>
          <p className="mt-2 text-xs text-muted">
            Three simple steps between you and a clear growth plan.
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {nextSteps.map((step) => (
            <div key={step.num} className="text-center">
              <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-black text-white">
                {step.num}
              </div>
              <h3 className="text-base font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-xs leading-6 text-muted">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Common Questions */}
      <section className="border-t border-border bg-surface py-16 sm:py-20">
        <div className="site-container max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-extrabold tracking-tight sm:text-3xl">
            Common Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div
                key={f.q}
                className="rounded-2xl border border-border bg-background p-6"
              >
                <h3 className="text-base font-bold text-foreground">{f.q}</h3>
                <p className="mt-2 text-sm leading-6 text-foreground-soft">
                  {f.a}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl border border-accent/25 bg-accent-soft p-8 text-center sm:p-10">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Ready to Grow Your Delhi NCR Business?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-foreground-soft">
              Your free session takes 30 minutes. The clarity lasts much longer.
              No risk, no pressure — just a focused conversation.
            </p>
            <div className="mt-6 flex flex-col items-center gap-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="site-button-primary"
              >
                Book My Free Session
              </a>
              <span className="text-xs text-muted">
                Or call us at {siteConfig.phoneDisplay}
              </span>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-muted">
              Explore our services
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {dropdownServiceLinks.slice(0, 4).map((svc) => (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className="rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground-soft transition-colors hover:border-accent hover:text-accent"
                >
                  {svc.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
