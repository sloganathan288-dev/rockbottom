"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { SERVICES } from "@/data/services";
import { whatsappLink } from "@/data/site";

type FormState = "idle" | "submitting" | "success" | "error";

const BUDGET_OPTIONS = [
  "Not sure yet",
  "Under ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "Above ₹1,00,000",
];

const inputClass =
  "w-full rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-stone outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/25";

const labelClass = "mb-1.5 block text-sm font-medium text-charcoal";

/**
 * Project enquiry form — posts to /api/contact.
 */
export default function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setError(null);

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json()) as { ok: boolean; error?: string };

      if (!res.ok || !body.ok) {
        throw new Error(body.error ?? "Something went wrong. Please try again.");
      }

      setState("success");
      form.reset();
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (state === "success") {
    return (
      <div className="flex flex-col items-start rounded-3xl border border-brand/30 bg-brand-soft p-8">
        <CheckCircle2
          className="h-10 w-10 text-brand-dark"
          aria-hidden="true"
        />
        <h3 className="mt-4 text-xl font-bold text-charcoal">
          Enquiry received!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
          Thanks for reaching out — we&apos;ll review your project details and
          get back to you soon.
        </p>
        <a
          href={whatsappLink("Hi ROCK BOTTOM! I just submitted a project enquiry on your website.")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-brand-light"
        >
          Prefer chat? Message us on WhatsApp
        </a>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-4 text-sm font-medium text-charcoal/60 underline underline-offset-4 hover:text-charcoal"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-charcoal/10 bg-white p-6 shadow-[0_20px_60px_-40px_rgba(17,24,32,0.35)] sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name <span className="text-brand-dark">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email <span className="text-brand-dark">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="whatsapp" className={labelClass}>
            WhatsApp number
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            placeholder="+91 ..."
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="company" className={labelClass}>
            Company name <span className="text-charcoal/40">(optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Your company"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="service" className={labelClass}>
            Service required <span className="text-brand-dark">*</span>
          </label>
          <select id="service" name="service" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select a service
            </option>
            {SERVICES.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="budget" className={labelClass}>
            Project budget <span className="text-charcoal/40">(optional)</span>
          </label>
          <select id="budget" name="budget" defaultValue="" className={inputClass}>
            <option value="">Prefer not to say</option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Project description <span className="text-brand-dark">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Tell us about your project — goals, timeline, anything that helps..."
            className={`${inputClass} resize-y`}
          />
        </div>

        {/* Honeypot — hidden from humans, catches basic bots */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </div>

      {state === "error" && error ? (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="btn-shine mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-charcoal transition-all hover:bg-brand-light hover:shadow-[0_12px_30px_-12px_rgba(26,178,254,0.8)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {state === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          <>
            Send enquiry
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
