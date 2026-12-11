import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ServiceVisualDiagram } from "./ServiceVisualDiagram";
import { InverseCtaBanner } from "./InverseCtaBanner";
import {
  serviceDetailsBySlug,
  type ServiceDetailSpec,
} from "@/data/services";
import { blogPosts } from "@/data/blog";
import { getWhatsAppUrl, siteConfig } from "@/data/site-config";

export function ServiceLandingTemplate({ spec }: { spec: ServiceDetailSpec }) {
  const relatedBlogs = blogPosts.slice(0, 2);

  return (
    <main id="main-content" className="bg-background pt-[76px] text-foreground">
      {/* Split Hero with Custom HTML/CSS UI Diagram */}
      <section className="border-b border-border py-16 sm:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-[1.04fr_.96fr]">
          <div>
            <p className="site-eyebrow mb-6">{spec.eyebrow}</p>
            <h1 className="site-heading text-foreground">
              {spec.headline}{" "}
              <span className="text-accent">{spec.accentWord}</span>
            </h1>
            <p className="site-lead mt-6">{spec.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/free-consultation" className="site-button-primary">
                Get Free Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppUrl(
                  `Hi ClickRise Productions! I'm interested in ${spec.navTitle}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="site-button-secondary"
              >
                <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <ServiceVisualDiagram type={spec.visualType} />
        </div>
      </section>

      {/* Why Choose ClickRise */}
      <section className="site-container py-20">
        <p className="site-eyebrow mb-4">Why ClickRise Productions</p>
        <h2 className="site-heading mb-10">
          Built for clarity and{" "}
          <span className="text-accent">real conversions.</span>
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          {spec.whyChoose.map((item) => (
            <div key={item.title} className="site-card p-7">
              <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-foreground-soft">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Tier Packages */}
      <section className="border-y border-border bg-surface py-20">
        <div className="site-container">
          <div className="mb-12 max-w-2xl">
            <p className="site-eyebrow mb-4">Transparent scopes</p>
            <h2 className="site-heading">
              {spec.navTitle}{" "}
              <span className="text-accent">Packages</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-foreground-soft">
              Clear deliverables with zero hidden retainers. Every package
              includes responsive communication from our Noida studio.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {spec.packages.map((pkg) => (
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
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech & Tool Stack */}
      <section className="site-container py-16">
        <div className="flex flex-col gap-6 rounded-3xl border border-border bg-surface-soft p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="site-eyebrow mb-2">Tools &amp; stack</p>
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
              Modern Technologies We Use
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {spec.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-bold text-foreground-soft"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="site-container max-w-4xl py-12">
        <h2 className="mb-8 text-2xl font-extrabold tracking-tight sm:text-3xl">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {spec.faqs.map((faq) => (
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

      {/* Other Services & Related Reading */}
      <section className="border-t border-border bg-surface py-16">
        <div className="site-container grid gap-12 lg:grid-cols-2">
          <div>
            <p className="site-eyebrow mb-4">Other services in {siteConfig.city}</p>
            <div className="space-y-3">
              {spec.otherSlugs.map((slug) => {
                const other = serviceDetailsBySlug[slug];
                return (
                  <Link
                    key={slug}
                    href={`/delhi/${slug}`}
                    className="group flex items-center justify-between rounded-2xl border border-border bg-background p-5 transition-colors hover:border-accent"
                  >
                    <div>
                      <h3 className="font-bold text-foreground group-hover:text-accent">
                        {other.navTitle}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-xs text-muted">
                        {other.lead}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <p className="site-eyebrow mb-4">Related reading</p>
            <div className="space-y-3">
              {relatedBlogs.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group block rounded-2xl border border-border bg-background p-5 transition-colors hover:border-accent"
                >
                  <p className="text-[0.65rem] font-bold uppercase tracking-wider text-accent">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="mt-1.5 font-bold text-foreground group-hover:text-accent">
                    {post.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <InverseCtaBanner />
    </main>
  );
}
