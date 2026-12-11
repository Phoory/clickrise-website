"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppUrl, siteConfig } from "@/data/site-config";

const goals = [
  "Website Design & Development",
  "Social Media & Reels Growth",
  "Photo & Video Production",
  "Google & Meta Performance Ads",
  "Shopify / WordPress Store",
];

export function ConsultationFormClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [service, setService] = useState("");
  const [goalNote, setGoalNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    const waText = `Hi ClickRise Productions! I just booked a free strategy session.\nName: ${name}\nPhone: ${phone}\nBusiness: ${business}\nFocus: ${service}${
      goalNote ? `\nGoal: ${goalNote}` : ""
    }`;

    return (
      <div className="rounded-3xl border border-accent/30 bg-surface p-8 text-center shadow-xl">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-accent">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="text-2xl font-bold text-foreground">
          Session Request Confirmed
        </h3>
        <p className="mt-3 text-sm leading-6 text-foreground-soft">
          We&apos;ve logged your strategy session request for{" "}
          <span className="font-semibold text-foreground">{business || name}</span>.
          Our Noida team calls within 24 hours to lock in your 30-minute slot.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <a
            href={getWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white hover:bg-[#20BA5A]"
          >
            <FaWhatsapp className="h-4 w-4" />
            Confirm Slot on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-xs font-semibold text-muted underline hover:text-foreground cursor-pointer"
          >
            Edit submission
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
      <h3 className="text-2xl font-bold text-foreground">
        Book Your Free Session
      </h3>
      <p className="mt-1 text-xs text-muted">
        No obligation, no sales pitch. Just honest, actionable advice.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-foreground-soft">
            Your Name *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Rahul Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-foreground-soft">
              Phone / WhatsApp *
            </label>
            <input
              type="tel"
              required
              placeholder="+91 85279 12149"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-foreground-soft">
              Email *
            </label>
            <input
              type="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-foreground-soft">
            Business / Brand Name *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. ClickRise Studio"
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-foreground-soft">
            What do you need help with? *
          </label>
          <select
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            <option value="">Select a service...</option>
            {goals.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-foreground-soft">
            What&apos;s your main goal or challenge? (optional)
          </label>
          <textarea
            rows={3}
            placeholder="e.g. We want consistent leads from Instagram Reels and a faster website..."
            value={goalNote}
            onChange={(e) => setGoalNote(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </div>

        <button type="submit" className="site-button-primary w-full">
          Book My Free Strategy Session
          <ArrowRight className="h-4 w-4" />
        </button>

        <p className="text-center text-[0.68rem] text-muted">
          We&apos;ll call you within 24 hours. No spam, no pressure.
        </p>
      </form>

      <div className="mt-6 flex flex-col gap-2.5 border-t border-border pt-5 sm:hidden">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white"
        >
          <FaWhatsapp className="h-4 w-4" />
          Book via WhatsApp
        </a>
        <a
          href={siteConfig.phoneHref}
          className="site-button-secondary !min-h-0 !py-2.5 text-xs"
        >
          <Phone className="h-3.5 w-3.5" />
          Call: {siteConfig.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
