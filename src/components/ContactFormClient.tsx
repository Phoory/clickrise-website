"use client";

import { useState, type FormEvent } from "react";
import { Calendar, CheckCircle2, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import { getWhatsAppUrl, siteConfig } from "@/data/site-config";

const serviceOptions = [
  "Website Development",
  "Social Media Management",
  "Digital Marketing",
  "Photo & Video Production",
  "WordPress Development",
  "Shopify Development",
  "Podcast Production",
  "Other",
];

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) return;
    setSubmitted(true);
  };

  if (submitted) {
    const waSummary = `Hi ClickRise Productions! My name is ${name}. Email: ${email}${
      phone ? `, Phone: ${phone}` : ""
    }. Interested in: ${service || "Agency Services"}. Message: ${message}`;

    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center shadow-lg">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-accent">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="text-2xl font-bold text-foreground">
          Message Received
        </h3>
        <p className="mt-3 text-sm leading-6 text-foreground-soft">
          Thanks, <span className="font-semibold text-foreground">{name}</span>.
          Our Noida team will review your enquiry and reach back out shortly via{" "}
          {siteConfig.email} or phone.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={getWhatsAppUrl(waSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#20BA5A]"
          >
            <FaWhatsapp className="h-4 w-4" />
            Fast-track on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setPhone("");
              setService("");
              setMessage("");
            }}
            className="site-button-secondary !min-h-0 !py-3 text-sm"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
      <h3 className="mb-6 text-xl font-bold text-foreground">
        Send Us a Message
      </h3>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Hidden Honeypot */}
        <div
          aria-hidden="true"
          className="absolute -z-10 h-0 w-0 overflow-hidden opacity-0"
        >
          <label htmlFor="website">Website</label>
          <input
            type="text"
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* Name */}
        <div className="relative">
          <input
            type="text"
            id="contact-name"
            name="name"
            required
            placeholder=" "
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="peer w-full rounded-lg border border-border bg-background px-4 pb-2 pt-6 text-sm text-foreground transition-all duration-300 focus:border-accent focus:outline-none"
          />
          <label
            htmlFor="contact-name"
            className="pointer-events-none absolute left-4 top-2 text-xs text-accent transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent"
          >
            Name *
          </label>
        </div>

        {/* Email */}
        <div className="relative">
          <input
            type="email"
            id="contact-email"
            name="email"
            required
            placeholder=" "
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="peer w-full rounded-lg border border-border bg-background px-4 pb-2 pt-6 text-sm text-foreground transition-all duration-300 focus:border-accent focus:outline-none"
          />
          <label
            htmlFor="contact-email"
            className="pointer-events-none absolute left-4 top-2 text-xs text-accent transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent"
          >
            Email *
          </label>
        </div>

        {/* Phone */}
        <div className="relative">
          <input
            type="tel"
            id="contact-phone"
            name="phone"
            placeholder=" "
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="peer w-full rounded-lg border border-border bg-background px-4 pb-2 pt-6 text-sm text-foreground transition-all duration-300 focus:border-accent focus:outline-none"
          />
          <label
            htmlFor="contact-phone"
            className="pointer-events-none absolute left-4 top-2 text-xs text-accent transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent"
          >
            Phone (Optional)
          </label>
        </div>

        {/* Service Select */}
        <div className="relative">
          <select
            id="contact-service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-4 pb-2.5 pt-6 text-sm text-foreground transition-all duration-300 focus:border-accent focus:outline-none"
          >
            <option value="">Select a service</option>
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <label
            htmlFor="contact-service"
            className="pointer-events-none absolute left-4 top-2 text-xs text-muted"
          >
            Service Interested In *
          </label>
        </div>

        {/* Message */}
        <div className="relative">
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            placeholder=" "
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="peer w-full rounded-lg border border-border bg-background px-4 pb-2 pt-6 text-sm text-foreground transition-all duration-300 focus:border-accent focus:outline-none"
          />
          <label
            htmlFor="contact-message"
            className="pointer-events-none absolute left-4 top-2 text-xs text-accent transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent"
          >
            Message *
          </label>
        </div>

        <button type="submit" className="site-button-primary w-full">
          <Send className="h-4 w-4" />
          Send Message
        </button>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <Link
            href="/free-consultation"
            className="site-button-secondary !min-h-0 !py-2.5 text-xs"
          >
            <Calendar className="h-3.5 w-3.5 text-accent" />
            Schedule a Call
          </Link>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="site-button-secondary !min-h-0 !py-2.5 text-xs"
          >
            <FaWhatsapp className="h-3.5 w-3.5 text-[#25D366]" />
            Chat with Us
          </a>
        </div>
      </form>
    </div>
  );
}
