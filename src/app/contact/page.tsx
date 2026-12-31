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
        <div className="mx-auto max-w-[1400px] px-6 pt-28 pb-16">
          {/* Hero */}
          <section className="pt-16 pb-12">
            <h1 className="font-heading text-[64px] lg:text-[96px] font-medium tracking-tight leading-none">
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
          <section className="py-12">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {offices.map((office) => (
                <div
                  key={office.country}
                  className="rounded-2xl bg-white p-6"
                >
                  <a
                    href={`tel:${office.tel}`}
                    className="font-heading text-lg font-medium transition-opacity hover:opacity-70"
                  >
                    {office.phone}
                  </a>
                  <h4 className="mt-4 font-heading text-base font-medium">
                    {office.country}
                  </h4>
                  <p className="mt-1 text-sm text-neutral-500">
                    {office.address}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA heading */}
          <section className="py-12">
            <h2 className="max-w-2xl font-heading text-[28px] font-medium tracking-tight lg:text-[36px]">
              Have a laboratory equipment requirement? Reach out, and we&apos;ll find the right solution.
            </h2>
          </section>

          {/* Contact form */}
          <section className="py-12">
            <div className="rounded-2xl bg-white p-8">
              <h3 className="mb-8 font-heading text-xl font-medium tracking-tight">
                Write to us
              </h3>

              <ContactForm />
            </div>
          </section>

          {/* FAQ */}
          <section className="py-12">
            <FAQ />
          </section>

          {/* CEO Card */}
          <section className="py-12">
            <div className="rounded-2xl bg-white p-8">
              <CEOCard />
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </LenisWrapper>
  );
}
