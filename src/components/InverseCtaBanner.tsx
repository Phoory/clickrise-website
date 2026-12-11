import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

interface InverseCtaBannerProps {
  eyebrow?: string;
  headlinePrefix?: string;
  headlineAccent?: string;
  lead?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function InverseCtaBanner({
  eyebrow = "Have something in mind?",
  headlinePrefix = "Let's make the next move",
  headlineAccent = "count.",
  lead = "Tell us what you're building in Noida or across Delhi NCR, where you want to go, and what help you need. We'll take it from there.",
  primaryLabel = "Talk to our team",
  primaryHref = "/free-consultation",
  secondaryLabel = "Contact details",
  secondaryHref = "/contact",
}: InverseCtaBannerProps) {
  return (
    <section className="site-container py-24 lg:py-32">
      <div className="site-surface-inverse rounded-[2rem] px-7 py-14 sm:px-12 sm:py-20 lg:px-16">
        <div className="max-w-3xl">
          <p className="site-eyebrow mb-6">{eyebrow}</p>
          <h2 className="site-heading">
            {headlinePrefix}{" "}
            <span className="text-accent">{headlineAccent}</span>
          </h2>
          <p className="site-muted-inverse mt-6 max-w-2xl text-base leading-8 sm:text-lg">
            {lead}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={primaryHref} className="site-button-primary">
              {primaryLabel}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-full border border-background/25 px-6 py-3.5 text-sm font-bold text-background transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              {secondaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
