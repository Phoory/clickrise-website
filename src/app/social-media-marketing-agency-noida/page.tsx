import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  MapPin,
  Megaphone,
  MessageSquare,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ServiceVisualDiagram } from "@/components/ServiceVisualDiagram";
import { InverseCtaBanner } from "@/components/InverseCtaBanner";
import { getWhatsAppUrl, siteConfig } from "@/data/site-config";
import { blogPosts } from "@/data/blog";

const PAGE_URL =
  "https://www.clickriseproductions.com/social-media-marketing-agency-noida";

export const metadata: Metadata = {
  title: "Social Media Marketing Agency in Noida | Reels, Ads & Growth",
  description:
    "Looking for a results-driven social media marketing agency in Noida? ClickRise Productions combines Instagram Reels production, on-site Noida shoots, LinkedIn content, and Meta Ads to generate real enquiries across Noida & Delhi NCR.",
  alternates: {
    canonical: "/social-media-marketing-agency-noida",
  },
  keywords: [
    "social media marketing agency in Noida",
    "social media marketing agencies in Noida",
    "best social media agency Noida",
    "Instagram marketing agency Noida",
    "reels production agency Noida",
    "social media management Noida Sector 18 Sector 62",
    "Meta ads agency Noida",
  ],
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Social Media Marketing Agency in Noida | ClickRise Productions",
    description:
      "In-house Noida shoots, scroll-stopping Reels, monthly content systems, and Meta Ads managed under one roof for Noida & Delhi NCR brands.",
    images: [{ url: "/logo/clickrise-light.png", width: 960, height: 312 }],
  },
};

const capabilities = [
  {
    icon: Camera,
    title: "On-Site Shoots Across Noida",
    description:
      "Unlike remote agencies recycling stock clips, our Noida production crew shoots directly at your cafe, clinic, salon, office, or showroom in 4K.",
  },
  {
    icon: Sparkles,
    title: "High-Retention Instagram Reels",
    description:
      "Hook-first scripting, crisp pacing, sound design, and clean motion captions built to turn local Noida viewers into profile clicks and DMs.",
  },
  {
    icon: Target,
    title: "Meta Ads & Local Lead Funnels",
    description:
      "Geo-targeted Instagram & Facebook lead generation and WhatsApp click campaigns optimized for cost-per-enquiry across Noida & Delhi NCR.",
  },
  {
    icon: Megaphone,
    title: "Monthly Content & Grid Strategy",
    description:
      "Cohesive calendars spanning Reels, educational carousels, founder stories, and daily story sequences tailored to your target buyer.",
  },
  {
    icon: MessageSquare,
    title: "DM & WhatsApp Enquiry Routing",
    description:
      "Every bio, highlight, story CTA, and caption is structured to move interested prospects seamlessly into WhatsApp or booked consultations.",
  },
  {
    icon: TrendingUp,
    title: "Lead-First Monthly Reporting",
    description:
      "No vanity-metric fluff — clear monthly reporting tracking reach in Noida/NCR, saves, profile visits, WhatsApp clicks, and cost per lead.",
  },
];

const noidaHubs = [
  {
    area: "Sector 18 & Sector 104",
    focus: "Cafes, restaurants, salons, fashion boutiques & luxury retail",
  },
  {
    area: "Sector 62, 63 & Electronic City",
    focus: "IT companies, B2B SaaS, education institutes & founder branding",
  },
  {
    area: "Sector 125, 135 & Noida Expressway",
    focus: "Corporate offices, real estate developers & high-growth D2C brands",
  },
  {
    area: "Greater Noida, Noida Ext. & Indirapuram",
    focus: "Clinics, dental/dermatology practices, fitness studios & local services",
  },
];

const packages = [
  {
    name: "Noida Presence Retainer",
    price: "Starting at ₹22,000 / mo",
    description:
      "Consistent, polished social media presence for growing Noida businesses.",
    features: [
      "12 custom posts/month (Reels + Carousels)",
      "Monthly content calendar & hook scripting",
      "Story sequence playbook & bio optimization",
      "Monthly reach, saves & enquiry report",
    ],
  },
  {
    name: "Growth & Noida Shoot Partner",
    price: "Starting at ₹42,000 / mo",
    featured: true,
    description:
      "Our most popular package — full creative strategy + monthly on-location shoot day in Noida.",
    features: [
      "18–20 posts/month (10+ custom vertical Reels)",
      "Monthly on-site 4K shoot day anywhere in Noida / NCR",
      "Instagram, Facebook, LinkedIn & YouTube Shorts distribution",
      "Meta Ads campaign setup + DM/WhatsApp lead funnel",
    ],
  },
  {
    name: "Full-Stack Brand Scale",
    price: "Custom Quote",
    description:
      "High-frequency video engine paired with performance ads & landing pages for rapid scaling.",
    features: [
      "Daily short-form & carousel creative pipeline",
      "2+ monthly studio or on-location shoot days",
      "Creator/influencer collaboration management",
      "Full-funnel Meta & Google Ads creative testing",
    ],
  },
];

const faqs = [
  {
    q: "What makes ClickRise Productions stand out among social media marketing agencies in Noida?",
    a: "Most agencies outsource shoots or rely on generic Canva templates. Because our studio is based right in Noida, we handle strategy, on-location 4K filming, Reels editing, website landing pages, and Meta Ads together under one connected team.",
  },
  {
    q: "How much does a social media marketing agency in Noida charge per month?",
    a: "Social media management retainers in Noida typically start around ₹22,000/month for steady content calendars and ₹42,000/month when monthly on-site Noida shoots, Reels production, and paid ad alignment are included.",
  },
  {
    q: "Do you visit our office, cafe, clinic, or store in Noida to shoot Reels?",
    a: "Yes. Our crew regularly shoots on location across Noida Sector 18, Sector 62, Sector 63, Sector 104, Sector 125, Sector 135, Noida Expressway, Greater Noida, and across Delhi NCR.",
  },
  {
    q: "How soon can we see leads and enquiries from social media marketing?",
    a: "Paid Meta Ads and WhatsApp-funnel Reels campaigns typically generate qualified Noida enquiries within the first 7–14 days, while organic Reels reach and brand authority compound significantly over 60–90 days.",
  },
  {
    q: "Which platforms do you manage?",
    a: "We specialize in Instagram (Reels, Carousels, Stories), LinkedIn (founder & B2B growth), Facebook, and YouTube Shorts, aligned with your Google Business Profile and website conversion flow.",
  },
  {
    q: "Can we start with a free social media audit before signing a retainer?",
    a: "Yes — book a free 30-minute strategy call and we will review your current Instagram/LinkedIn profile, competitor positioning in Noida, and top 3 immediate growth wins with zero obligation.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Social Media Marketing Agency in Noida",
  serviceType: "Social Media Marketing",
  provider: {
    "@type": "ProfessionalService",
    name: siteConfig.brandName,
    url: "https://www.clickriseproductions.com",
    telephone: "+918527912149",
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Noida",
      addressRegion: "UP",
      addressCountry: "IN",
    },
  },
  areaServed: [
    "Noida",
    "Greater Noida",
    "Noida Sector 18",
    "Noida Sector 62",
    "Noida Sector 63",
    "Noida Expressway",
    "Delhi NCR",
  ],
  url: PAGE_URL,
  description:
    "Full-service social media marketing agency in Noida offering Instagram Reels production, on-site shoots, content strategy, and Meta Ads.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.clickriseproductions.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: "https://www.clickriseproductions.com/services",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Social Media Marketing Agency in Noida",
      item: PAGE_URL,
    },
  ],
};

export default function SocialMediaAgencyNoidaPage() {
  const socialGuides = blogPosts.slice(0, 3);

  return (
    <main id="main-content" className="bg-background pt-[76px] text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden border-b border-border py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="site-hero-glow absolute inset-0 -z-10"
        />
        <div className="site-container grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex items-center gap-2 text-xs font-semibold text-muted"
            >
              <Link href="/" className="hover:text-accent">
                Home
              </Link>
              <span>/</span>
              <Link href="/services" className="hover:text-accent">
                Services
              </Link>
              <span>/</span>
              <span className="text-accent">Social Media Agency Noida</span>
            </nav>

            <p className="site-eyebrow mb-5">
              Social Media Marketing Agency · Noida &amp; Delhi NCR
            </p>
            <h1 className="site-heading text-foreground">
              Social Media Marketing Agency in{" "}
              <span className="text-accent">Noida</span> Built for Real Leads.
            </h1>
            <p className="site-lead mt-6">
              ClickRise Productions helps Noida businesses turn Instagram Reels,
              LinkedIn authority, on-location 4K shoots, and targeted Meta Ads
              into predictable WhatsApp enquiries and booked customers.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/free-consultation" className="site-button-primary">
                Get Free Social Media Audit
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppUrl(
                  "Hi ClickRise Productions! I'm looking for a social media marketing agency in Noida. Can we discuss my brand?"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="site-button-secondary"
              >
                <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
                WhatsApp Our Noida Team
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 text-xs font-semibold text-foreground-soft">
              <span>On-Site Noida Shoots</span>
              <span className="h-1 w-1 rounded-full bg-accent" />
              <span>Instagram Reels &amp; LinkedIn</span>
              <span className="h-1 w-1 rounded-full bg-accent" />
              <span>Meta Ads &amp; Lead Funnels</span>
            </div>
          </div>

          <ServiceVisualDiagram type="calendar" />
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="site-container py-20 lg:py-24">
        <div className="mb-12 max-w-3xl">
          <p className="site-eyebrow mb-4">What we deliver</p>
          <h2 className="site-heading">
            Everything your Noida brand needs to{" "}
            <span className="text-accent">win attention.</span>
          </h2>
          <p className="mt-4 text-sm leading-7 text-foreground-soft sm:text-base">
            Instead of splitting shoots, editing, social calendars, and paid ads
            across freelancers, one focused Noida studio executes the full
            growth loop.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="site-card p-7">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-foreground-soft">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Noida Local Areas Covered */}
      <section className="border-y border-border bg-surface-soft py-20">
        <div className="site-container">
          <div className="mb-10 max-w-2xl">
            <p className="site-eyebrow mb-4">Hyper-local Noida execution</p>
            <h2 className="site-heading">
              Serving brands across{" "}
              <span className="text-accent">every Noida hub.</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-foreground-soft">
              Our local team understands Noida audiences, hyper-local ad radius
              targeting, and shoots on-site without outstation crew delays.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {noidaHubs.map((hub) => (
              <div
                key={hub.area}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-accent">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{hub.area}</span>
                </div>
                <p className="text-sm leading-6 text-foreground-soft">
                  {hub.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Tier Noida Packages */}
      <section className="border-b border-border bg-surface py-20 lg:py-24">
        <div className="site-container">
          <div className="mb-12 max-w-2xl">
            <p className="site-eyebrow mb-4">Transparent monthly plans</p>
            <h2 className="site-heading">
              Social Media Marketing{" "}
              <span className="text-accent">Packages in Noida</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-foreground-soft">
              Flexible retainers built for Noida startups, local businesses, and
              scaling D2C brands — zero long-term lock-ins.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`flex flex-col justify-between rounded-3xl border p-7 ${
                  pkg.featured
                    ? "border-accent bg-background shadow-xl"
                    : "border-border bg-background"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-foreground">
                      {pkg.name}
                    </h3>
                    {pkg.featured && (
                      <span className="rounded-full bg-accent px-3 py-1 text-[0.62rem] font-extrabold uppercase tracking-wider text-white">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-2xl font-extrabold text-accent">
                    {pkg.price}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-muted">
                    {pkg.description}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                    {pkg.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-xs leading-5 text-foreground-soft"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/free-consultation"
                  className={`mt-8 w-full ${
                    pkg.featured
                      ? "site-button-primary"
                      : "site-button-secondary"
                  }`}
                >
                  Book Free Strategy Call
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="site-container max-w-4xl py-20">
        <p className="site-eyebrow mb-4">Common questions</p>
        <h2 className="site-heading mb-10">
          Social Media Marketing in Noida:{" "}
          <span className="text-accent">FAQs</span>
        </h2>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <h3 className="text-base font-bold text-foreground">{faq.q}</h3>
              <p className="mt-2 text-sm leading-6 text-foreground-soft">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Guides */}
      <section className="border-t border-border bg-surface py-16">
        <div className="site-container">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="site-eyebrow mb-3">Noida growth playbooks</p>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Related Social &amp; Digital Guides
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-xs font-extrabold uppercase tracking-[0.14em] text-accent hover:text-accent-strong"
            >
              All insights ↗
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {socialGuides.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="site-card group p-6"
              >
                <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-accent">
                  {post.category}
                </p>
                <h3 className="mt-2 line-clamp-2 text-lg font-bold text-foreground group-hover:text-accent">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted">
                  {post.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <InverseCtaBanner
        eyebrow="Ready to grow in Noida?"
        headlinePrefix="Partner with a Noida social team that drives"
        headlineAccent="enquiries."
        lead="Book a free 30-minute audit with ClickRise Productions — walk away with a clear 90-day Reels, content, and Meta Ads roadmap for your Noida business."
        primaryLabel="Book Free Social Audit"
        primaryHref="/free-consultation"
        secondaryLabel="Call +91 85279 12149"
        secondaryHref="/contact"
      />
    </main>
  );
}
