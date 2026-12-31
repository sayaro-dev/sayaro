import { Header } from "@/components/ui/header-2";
import { Footer } from "@/components/sites/resido/Footer";
import { LenisWrapper } from "@/components/sites/resido/LenisWrapper";
import { ContactForm } from "@/components/sites/resido/ContactForm";
import { CEOCard } from "@/components/sites/resido/CEOCard";
import { FAQ } from "@/components/sites/resido/FAQ";
import { contactCards } from "@/lib/contact-cards";
import { getSiteSettings } from "@/lib/site-content";
import { client } from "@/lib/sanity";
import { faqsQuery } from "@/lib/sanity-queries";

export const revalidate = 60;

export default async function ContactPage() {
  const [faqs, settings] = await Promise.all([
    client.fetch(faqsQuery),
    getSiteSettings(),
  ]);

  return (
    <LenisWrapper>
      <Header />

      <main>
        <div className="mx-auto max-w-[1400px] px-6 pb-8 pt-6 lg:pb-16 lg:pt-28">
          {/* Hero */}
          <section className="pb-6 pt-8 lg:pb-12 lg:pt-16">
            <h1 className="font-heading text-[48px] lg:text-[96px] font-medium tracking-tight leading-none">
              Get in Touch
            </h1>
            <a
              href={`mailto:${settings.email}`}
              className="mt-4 block py-1 font-heading text-lg lg:text-2xl text-neutral-400 transition-opacity hover:opacity-70"
            >
              {settings.email}
            </a>
          </section>

          {/* Office cards */}
          <section className="py-6 lg:py-12">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6 lg:grid-cols-4">
              {contactCards(settings).map((card) => (
                <div key={card.title} className="rounded-2xl bg-white p-6">
                  <h2 className="font-heading text-base font-medium">{card.title}</h2>
                  {card.link && (
                    <a
                      href={card.link.href}
                      className="mt-1 inline-block py-1 text-sm transition-opacity [overflow-wrap:anywhere] hover:opacity-70"
                    >
                      {card.link.text}
                    </a>
                  )}
                  {card.text && (
                    <p className="mt-1 whitespace-pre-line text-sm text-neutral-500">
                      {card.text}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* CTA heading */}
          <section className="py-6 lg:py-12">
            <h2 className="max-w-2xl font-heading text-[28px] font-medium leading-tight tracking-tight lg:text-[36px]">
              Have a laboratory equipment requirement? Reach out, and we&apos;ll find the right solution.
            </h2>
          </section>

          {/* Contact form */}
          <section className="py-6 lg:py-12">
            <div className="rounded-2xl bg-white p-6 lg:p-8">
              <h3 className="mb-8 font-heading text-xl font-medium tracking-tight">
                Write to us
              </h3>

              <ContactForm />
            </div>
          </section>

          {/* FAQ */}
          <section className="-mx-6">
            <FAQ faqs={faqs} />
          </section>

          {/* CEO Card */}
          <section className="py-6 lg:py-12">
            <div className="rounded-2xl bg-white p-6 lg:p-8">
              <CEOCard />
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </LenisWrapper>
  );
}
