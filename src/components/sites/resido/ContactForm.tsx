"use client";

import { useState } from "react";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import { openEnquiryEmail } from "@/lib/enquiry";
import { PillButton } from "./PillButton";

export function ContactForm() {
  const settings = useSiteSettings();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [consent, setConsent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    openEnquiryEmail(settings.email, name, email, details);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="name"
          className="mb-2 block font-heading text-xs uppercase tracking-wider text-neutral-400"
        >
          Your Name
        </label>
        <input
          id="name"
          type="text"
          required
          placeholder="Your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-base lg:text-sm outline-none transition-colors focus:border-neutral-400"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-2 block font-heading text-xs uppercase tracking-wider text-neutral-400"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-base lg:text-sm outline-none transition-colors focus:border-neutral-400"
        />
      </div>

      <div>
        <label
          htmlFor="details"
          className="mb-2 block font-heading text-xs uppercase tracking-wider text-neutral-400"
        >
          Equipment Requirement
        </label>
        <textarea
          id="details"
          required
          placeholder="Tell us the product, application, capacity, temperature range, and quantity you need..."
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          rows={5}
          className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-base lg:text-sm outline-none transition-colors focus:border-neutral-400"
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 size-5 shrink-0 rounded border-neutral-300"
        />
        <label htmlFor="consent" className="text-sm text-neutral-500">
          By clicking the Submit button you agree to our{" "}
          <a
            href="/legal/privacy-policy"
            className="underline hover:text-neutral-800"
          >
            Privacy Policy
          </a>{" "}
          &amp;{" "}
          <a
            href="/legal/terms-of-use"
            className="underline hover:text-neutral-800"
          >
            Terms
          </a>
        </label>
      </div>

      <PillButton
        variant="primary"
        type="submit"
        className="w-full"
      >
        Send Enquiry
      </PillButton>
    </form>
  );
}
