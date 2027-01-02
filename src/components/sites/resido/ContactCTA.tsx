"use client";

import * as m from "framer-motion/m";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import { SocialLinks } from "@/components/SocialLinks";
import { contactCards } from "@/lib/contact-cards";
import type { HomePageContent } from "@/types/sanity";
import { PillButton } from "@/components/sites/resido/PillButton";

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-10 6L2 7" />
    </svg>
  );
}

export function ContactCTA({ content }: { content: HomePageContent }) {
  const settings = useSiteSettings();

  return (
    <section className="py-12 lg:py-20 bg-background">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-16">
          {/* Left — heading + offices */}
          <div>
            <m.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <h3 className="font-heading text-[32px] leading-tight lg:text-[40px] font-medium tracking-tight">
                {content.contactTitle}
              </h3>
              <p className="text-neutral-500 mt-3">
                {content.contactText}
              </p>
            </m.div>

            <m.div
              className="mt-8 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:mt-12 lg:gap-y-10 min-[87.5rem]:grid-cols-4"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] as const }}
            >
              {contactCards(settings).map((card) => (
                <div key={card.title}>
                  <h4 className="font-heading text-[20px] font-medium">
                    {card.title}
                  </h4>
                  <div className="my-3 h-px bg-neutral-200 lg:my-5" />
                  {card.link && (
                    <a
                      href={card.link.href}
                      className="inline-block py-1 font-heading text-[15px] font-medium tracking-tight transition-opacity [overflow-wrap:anywhere] hover:opacity-70"
                    >
                      {card.link.text}
                    </a>
                  )}
                  {card.text && (
                    <p className="whitespace-pre-line text-sm leading-relaxed text-neutral-500">
                      {card.text}
                    </p>
                  )}
                </div>
              ))}
              {settings.socialLinks.length > 0 && (
                <div>
                  <h4 className="font-heading text-[20px] font-medium">Follow Us</h4>
                  <div className="my-3 h-px bg-neutral-200 lg:my-5" />
                  <SocialLinks />
                </div>
              )}
            </m.div>
          </div>

          {/* Right — Business Inquiry card */}
          <m.div
            className="rounded-2xl bg-white p-6 lg:p-8 h-fit lg:sticky lg:top-[100px]"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <h5 className="font-heading text-[22px] font-medium tracking-tight">
              Business Inquiry
            </h5>

            <div className="mt-6 space-y-4">
              <div>
                <span className="text-sm text-neutral-400 block mb-1">Email</span>
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-center gap-2 font-heading text-sm hover:opacity-70 transition-opacity"
                >
                  <MailIcon />
                  {settings.email}
                </a>
              </div>
            </div>

            <div className="mt-8">
              <PillButton variant="primary" href="/contact" className="w-full justify-center">
                Get in Touch
                <span className="ml-1 text-lg leading-none">&rsaquo;</span>
              </PillButton>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
