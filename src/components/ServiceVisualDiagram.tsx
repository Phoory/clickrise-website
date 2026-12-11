import type { ServiceDetailSpec } from "@/data/services";
import { Tilt3DCard } from "./Tilt3DCard";

export function ServiceVisualDiagram({
  type,
}: {
  type: ServiceDetailSpec["visualType"];
}) {
  return (
    <Tilt3DCard maxTilt={6} className="rounded-3xl">
      <ServiceVisualDiagramInner type={type} />
    </Tilt3DCard>
  );
}

function ServiceVisualDiagramInner({
  type,
}: {
  type: ServiceDetailSpec["visualType"];
}) {
  if (type === "sitemap") {
    return (
      <div className="service-visual service-visual--sitemap" aria-hidden="true">
        <div className="service-visual__sitemap-root">Home / Conversion Hub</div>
        <div className="service-visual__nodes">
          <div className="service-visual__node">Services &amp; Proof</div>
          <div className="service-visual__node">Portfolio &amp; Reels</div>
          <div className="service-visual__node">Lead Capture</div>
          <div className="service-visual__node">Local SEO Pages</div>
          <div className="service-visual__node">Insights &amp; Guides</div>
          <div className="service-visual__node">Book Consultation</div>
        </div>
        <div className="service-visual__stack">
          <span>Next.js · Core Web Vitals</span>
          <i>99+ Speed</i>
        </div>
      </div>
    );
  }

  if (type === "calendar") {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
    return (
      <div className="service-visual" aria-hidden="true">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-accent">
            Weekly Content Calendar
          </span>
          <span className="text-[0.65rem] font-semibold text-muted">
            ClickRise Social System
          </span>
        </div>
        <div className="service-visual__planner-row">
          <b>Reels</b>
          {days.map((d, i) => (
            <span key={d} className={i % 2 === 0 ? "is-filled" : ""}>
              {d}
            </span>
          ))}
        </div>
        <div className="service-visual__planner-row">
          <b>Carousel</b>
          {days.map((d, i) => (
            <span key={d} className={i === 1 || i === 3 ? "is-filled" : ""}>
              {d}
            </span>
          ))}
        </div>
        <div className="service-visual__planner-row">
          <b>Stories</b>
          {days.map((d) => (
            <span key={d} className="is-filled">
              {d}
            </span>
          ))}
        </div>
        <div className="service-visual__flow-labels">
          <span>Hook</span>
          <span>Shoot</span>
          <span>Edit</span>
          <span>Publish</span>
          <span>Convert</span>
        </div>
      </div>
    );
  }

  if (type === "storyboard") {
    const scenes = [
      { code: "01", label: "2s Visual Hook" },
      { code: "02", label: "Product Macro" },
      { code: "03", label: "Founder Story" },
      { code: "04", label: "Lifestyle Proof" },
      { code: "05", label: "Motion Titles" },
      { code: "06", label: "CTA End Frame" },
    ];
    return (
      <div className="service-visual" aria-hidden="true">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-accent">
            Production Storyboard
          </span>
          <span className="text-[0.65rem] font-semibold text-muted">
            9:16 + 16:9 Framing
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {scenes.map((scene) => (
            <div
              key={scene.code}
              className="rounded-xl border border-border bg-surface-raised p-3"
            >
              <span className="text-[0.65rem] font-black text-accent">
                {scene.code}
              </span>
              <p className="mt-2 text-xs font-bold text-foreground">
                {scene.label}
              </p>
            </div>
          ))}
        </div>
        <div className="service-visual__stack">
          <span>4K Cinema · Color Graded</span>
          <i>Noida &amp; NCR Crew</i>
        </div>
      </div>
    );
  }

  if (type === "funnel") {
    const stages = [
      { stage: "Search & Social Intent", metric: "Targeted Delhi NCR Buyers" },
      { stage: "Creative Hook & Ad Copy", metric: "High-CTR Variations" },
      { stage: "Dedicated Landing Page", metric: "Fast Load + Clear Proof" },
      { stage: "WhatsApp / Call Lead", metric: "Tracked Conversions" },
    ];
    return (
      <div className="service-visual" aria-hidden="true">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-accent">
            Acquisition Funnel
          </span>
          <span className="text-[0.65rem] font-semibold text-muted">
            Full Attribution
          </span>
        </div>
        <div className="space-y-2.5">
          {stages.map((item, idx) => (
            <div
              key={item.stage}
              className="flex items-center justify-between rounded-xl border border-border bg-surface-raised px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-black text-accent">
                  0{idx + 1}
                </span>
                <span className="text-xs font-bold text-foreground">
                  {item.stage}
                </span>
              </div>
              <span className="text-[0.65rem] font-semibold text-muted">
                {item.metric}
              </span>
            </div>
          ))}
        </div>
        <div className="service-visual__stack">
          <span>Google Ads · Meta Ads · SEO</span>
          <i>ROI Focused</i>
        </div>
      </div>
    );
  }

  if (type === "cms") {
    return (
      <div className="service-visual service-visual__cms-main" aria-hidden="true">
        <span>WordPress Block Architecture</span>
        <div className="mt-4 grid grid-cols-[110px_1fr] gap-3">
          <div className="space-y-2 rounded-xl border border-border bg-surface-raised p-3 text-[0.65rem] font-bold text-muted">
            <div className="text-accent">Pages</div>
            <div>Insights</div>
            <div>Services</div>
            <div>Media</div>
            <div>SEO Meta</div>
          </div>
          <div className="space-y-2.5 rounded-xl border border-border bg-surface-raised p-4">
            <div className="h-3 w-2/3 rounded bg-accent/25" />
            <div className="h-2.5 w-full rounded bg-border" />
            <div className="h-2.5 w-5/6 rounded bg-border" />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="h-12 rounded-lg border border-border bg-surface" />
              <div className="h-12 rounded-lg border border-border bg-surface" />
            </div>
          </div>
        </div>
        <div className="service-visual__stack">
          <span>Custom ACF Blocks · Fast Cache</span>
          <i>Zero Bloat</i>
        </div>
      </div>
    );
  }

  return (
    <div className="service-visual service-visual__commerce-steps" aria-hidden="true">
      <span>D2C Commerce Checkout Flow</span>
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-border bg-surface-raised p-3">
          <span className="block">01 PDP</span>
          <p className="mt-1.5 text-xs font-bold text-foreground">
            Rich Gallery &amp; Trust
          </p>
        </div>
        <div className="rounded-xl border border-accent/40 bg-accent-soft p-3">
          <span className="block">02 Cart</span>
          <p className="mt-1.5 text-xs font-bold text-foreground">
            Slide Upsell Drawer
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface-raised p-3">
          <span className="block">03 Pay</span>
          <p className="mt-1.5 text-xs font-bold text-foreground">
            UPI &amp; COD Ready
          </p>
        </div>
      </div>
      <div className="service-visual__stack">
        <span>Shopify OS 2.0 · Razorpay</span>
        <i>Higher AOV</i>
      </div>
    </div>
  );
}
