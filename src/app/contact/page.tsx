import { Mail, MapPin, Phone } from "lucide-react";
import { SocialLinks } from "@/components/SocialLinks";
import { Header } from "@/components/ui/header-2";
import { Footer } from "@/components/sites/resido/Footer";
import { LenisWrapper } from "@/components/sites/resido/LenisWrapper";
import { EnquiryForm } from "@/components/sites/resido/EnquiryForm";
import { FAQ } from "@/components/sites/resido/FAQ";
import { contactCards } from "@/lib/contact-cards";
import { getSiteSettings } from "@/lib/site-content";
import { client } from "@/lib/sanity";
import { faqsQuery, industriesQuery } from "@/lib/sanity-queries";
import type { Industry } from "@/types/sanity";

export const revalidate = 60;

const icons: Record<string, typeof Mail> = { "Head Office": MapPin, Phone, Email: Mail };

export default async function ContactPage() {
  const [faqs, categories, settings] = await Promise.all([
    client.fetch(faqsQuery),
    client.fetch<Industry[]>(industriesQuery),
    getSiteSettings(),
  ]);

  return (
    <LenisWrapper>
      <Header />

      <main>
        <section className="mx-auto grid max-w-[1400px] gap-10 px-6 pb-12 pt-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:pb-20 lg:pt-20">
          <div>
            <h1 className="font-heading text-[44px] font-medium leading-none tracking-[-0.04em] lg:text-[76px]">
              Get in Touch
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-neutral-600">
              Tell us what your laboratory needs and we&apos;ll help you find the right equipment.
            </p>

            <ul className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200 lg:mt-12">
              {contactCards(settings).map((card) => {
                const Icon = icons[card.title];
                return (
                  <li key={card.title} className="flex gap-4 py-5">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-brass-light">
                      <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-sm text-neutral-500">{card.title}</h2>
                      {card.link && (
                        <a
                          href={card.link.href}
                          className="inline-block py-0.5 font-heading text-[17px] font-medium tracking-tight [overflow-wrap:anywhere] hover:underline"
                        >
                          {card.link.text}
                        </a>
                      )}
                      {card.text && (
                        <p className="mt-0.5 whitespace-pre-line text-[15px] leading-relaxed text-neutral-600">{card.text}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
            <SocialLinks className="mt-6" />
          </div>

          <div
            id="enquiry"
            className="scroll-mt-28 self-start rounded-[24px] border border-neutral-100 bg-white p-5 shadow-[0_24px_64px_-32px_rgba(12,64,71,0.25)] sm:p-8 lg:p-10"
          >
            <h2 className="mb-6 font-heading text-[26px] font-medium tracking-tight lg:text-[32px]">Send an enquiry</h2>
            <EnquiryForm categories={categories.map((category) => category.sector)} />
          </div>
        </section>

        <FAQ faqs={faqs} />
      </main>

      <Footer />
    </LenisWrapper>
  );
}
