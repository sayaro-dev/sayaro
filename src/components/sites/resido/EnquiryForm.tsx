"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import { enquiryEmailUrl } from "@/lib/enquiry";
import { cn } from "@/lib/utils";
import { Dropdown, dropdownItem } from "./Dropdown";
import { PillButton } from "./PillButton";

const field =
  "w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-base outline-none transition-[border-color,box-shadow] placeholder:text-neutral-500 hover:border-neutral-300 focus:border-primary focus:ring-3 focus:ring-primary/10 lg:text-[15px]";

function Field({ label, optional, className, ...input }: { label: string; optional?: boolean } & React.ComponentProps<"input">) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-neutral-500"> (optional)</span>}
      </label>
      <input id={id} required={!optional} className={cn(field, "h-12")} {...input} />
    </div>
  );
}

/** Saves the enquiry in the Google Sheet. Pass `categories` for the full version with company, phone and category. */
export function EnquiryForm({ categories }: { categories?: string[] }) {
  const settings = useSiteSettings();
  const detailsId = useId();
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<{ message: string; emailUrl: string } | null>(null);
  const thanks = useRef<HTMLDivElement>(null);

  // The form disappears when it is sent, so move focus to what replaced it
  useEffect(() => {
    if (status === "sent") thanks.current?.focus();
  }, [status]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const values = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    setStatus("sending");
    setError(null);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, category, page: window.location.pathname }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error);
      }
      setStatus("sent");
    } catch (cause) {
      const known = cause instanceof Error && !(cause instanceof TypeError) && cause.message;
      setStatus("idle");
      setError({
        message: known || "We could not send your enquiry. Please check your connection.",
        emailUrl: enquiryEmailUrl(settings.email, values),
      });
    }
  }

  if (status === "sent") {
    return (
      <div ref={thanks} tabIndex={-1} role="status" className="flex flex-col items-start py-6 outline-none">
        <span className="flex size-14 items-center justify-center rounded-full bg-primary text-brass-light">
          <Check aria-hidden className="size-7" />
        </span>
        <p className="mt-6 font-heading text-[26px] font-medium leading-tight tracking-tight">Enquiry sent</p>
        <p className="mt-2 text-neutral-600">Thank you. We have your requirement and will reply by email.</p>
        <PillButton
          variant="secondary"
          className="mt-6 border border-neutral-300"
          onClick={() => {
            setCategory("");
            setStatus("idle");
          }}
        >
          Send another enquiry
        </PillButton>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={cn("grid gap-4", categories && "sm:grid-cols-2")}>
        <Field label="Your name" name="name" autoComplete="name" maxLength={100} />
        {categories && <Field label="Company or institution" name="company" autoComplete="organization" maxLength={150} optional />}
        <Field label="Email" name="email" type="email" autoComplete="email" maxLength={200} />
        {categories && <Field label="Phone" name="phone" type="tel" autoComplete="tel" maxLength={40} optional />}
      </div>

      {categories && (
        <div>
          <p className="mb-1.5 text-sm font-medium">
            Product category<span className="font-normal text-neutral-500"> (optional)</span>
          </p>
          <Dropdown
            label="Product category"
            value={category || "Choose a category"}
            className="relative"
            buttonClassName="h-12 rounded-xl bg-neutral-50 pl-4"
          >
            {["", ...categories].map((name) => (
              <li key={name}>
                <button type="button" aria-pressed={category === name} onClick={() => setCategory(name)} className={dropdownItem(category === name)}>
                  {name || "Not sure yet"}
                </button>
              </li>
            ))}
          </Dropdown>
        </div>
      )}

      <div>
        <label htmlFor={detailsId} className="mb-1.5 block text-sm font-medium">
          What do you need?
        </label>
        <textarea
          id={detailsId}
          name="details"
          required
          maxLength={5000}
          rows={categories ? 5 : 4}
          placeholder="Product, application, capacity, temperature range and quantity"
          className={cn(field, "py-3")}
        />
      </div>

      {/* Hidden from people; bots fill it in and are ignored */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm">
          {error.message}{" "}
          <a href={error.emailUrl} className="font-medium underline">
            Send it by email instead
          </a>
        </p>
      )}

      <PillButton type="submit" className={cn("w-full", status === "sending" && "pointer-events-none opacity-70")}>
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </PillButton>

      <p className="text-sm text-neutral-500">
        By sending this you agree to our{" "}
        <Link href="/legal/privacy-policy" target="_blank" className="underline hover:text-foreground">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/legal/terms-of-use" target="_blank" className="underline hover:text-foreground">
          Terms
        </Link>
        .
      </p>
    </form>
  );
}
