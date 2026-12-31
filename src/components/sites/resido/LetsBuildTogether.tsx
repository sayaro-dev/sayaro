"use client";

import * as m from "framer-motion/m";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import { PersonGreeting, PersonPhoto } from "./ContactPerson";
import { EnquiryForm } from "./EnquiryForm";
import { PillButton } from "./PillButton";

function CheckIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 mt-0.5 text-brass-light"
    >
      <path d="M9 12l2 2 4-4" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}

export function LetsBuildTogether() {
  const settings = useSiteSettings();

  return (
    <section className="py-12 lg:py-20 max-w-[1400px] mx-auto px-6">
      <div className="relative">
        {/* Petrol background card */}
        <div className="rounded-[24px] bg-primary px-5 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left — heading + bullets + contact card */}
            <m.div
              className="flex flex-col"
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <h2 className="font-heading text-[32px] lg:text-[48px] font-medium tracking-tight leading-tight text-white">
                {settings.enquiryTitle}
              </h2>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <div className="flex items-center gap-2">
                  <CheckIcon />
                  <span className="text-sm text-white/80">
                    Share your requirements.
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckIcon />
                  <span className="text-sm text-white/80">
                    Response within 24 hours.
                  </span>
                </div>
              </div>

              <div className="mt-auto pt-8 lg:pt-10">
                <div className="rounded-2xl bg-white p-6 sm:max-w-[320px]">
                  <PersonPhoto className="size-12" />
                  <p className="mt-3 font-heading text-sm font-medium">
                    <PersonGreeting />
                  </p>
                  <p className="text-sm text-neutral-500">Reach out anytime.</p>
                  <div className="mt-4">
                    <PillButton href="/contact" variant="primary">
                      Ask Questions
                      <span className="ml-1 text-lg leading-none">&rsaquo;</span>
                    </PillButton>
                  </div>
                </div>
              </div>
            </m.div>

            <div className="rounded-2xl bg-white p-6 lg:w-full lg:max-w-[480px] lg:justify-self-end lg:p-8">
              <h3 className="font-heading text-xl font-medium tracking-tight lg:text-2xl">
                Have an equipment requirement?
              </h3>
              <p className="mb-6 mt-1 text-sm text-neutral-500">
                We&apos;ll review and get back to you.
              </p>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
