import Link from "next/link";
import { CmsImage } from "@/components/CmsImage";
import { LenisWrapper } from "@/components/sites/resido/LenisWrapper";
import { Header } from "@/components/ui/header-2";
import { Footer } from "@/components/sites/resido/Footer";
import { ScrollReveal } from "@/components/sites/resido/ScrollReveal";
import { ImagePlaceholder } from "@/components/sites/resido/ImagePlaceholder";
import { LetsBuildTogether } from "@/components/sites/resido/LetsBuildTogether";
import { getAboutPage } from "@/lib/site-content";
import { client } from "@/lib/sanity";
import { industriesQuery } from "@/lib/sanity-queries";
import type { Industry } from "@/types/sanity";
import { PillButton } from "@/components/sites/resido/PillButton";

function AboutImage({ src, label, className, sizes = "(max-width: 1024px) 100vw, 50vw", eager }: { src?: string; label: string; className: string; sizes?: string; eager?: boolean }) {
  return src ? (
    <CmsImage src={src} alt="" width={1400} height={900} sizes={sizes} loading={eager ? "eager" : "lazy"} className={`${className} object-cover`} />
  ) : (
    <ImagePlaceholder label={label} className={className} />
  );
}

export default async function AboutPage() {
  const [about, categories] = await Promise.all([
    getAboutPage(),
    client.fetch<Industry[]>(industriesQuery),
  ]);

  return (
    <LenisWrapper>
      <Header />
      <main className="mx-auto max-w-[1400px] px-4 lg:px-6">
        {/* Title + photo */}
        <section className="grid items-center gap-10 pb-12 pt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-20">
          <div className="px-2 lg:px-0">
            <h1 className="text-balance font-heading text-[40px] font-medium leading-[1.04] tracking-[-0.04em] lg:text-[clamp(52px,5.2vw,76px)]">
              {about.title}
            </h1>
            <p className="mt-6 max-w-xl leading-relaxed text-neutral-600 lg:text-lg">{about.introText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillButton href="/products">Explore products</PillButton>
              <PillButton href="/contact" variant="secondary" className="border border-neutral-300">
                Get in touch
              </PillButton>
            </div>
          </div>
          <AboutImage src={about.introImageUrl} label="Laboratory workspace" className="aspect-[4/3] w-full rounded-[24px] lg:aspect-[5/6] lg:max-h-[620px]" eager />
        </section>

        {/* What we believe, and the three thoughts behind it */}
        <ScrollReveal>
          <section className="rounded-[24px] bg-primary px-6 py-12 text-white lg:px-16 lg:py-20">
            <h2 className="max-w-[1080px] font-heading text-[28px] font-medium leading-[1.2] tracking-[-0.03em] lg:text-[48px]">
              {about.introHeading}
            </h2>
            <ul className="mt-12 grid gap-8 lg:mt-20 lg:grid-cols-3 lg:gap-12">
              {about.cards.map((card) => (
                <li key={card.title} className="border-t border-brass-light/60 pt-5">
                  <h3 className="font-heading text-[20px] font-medium leading-snug tracking-tight text-brass-light">{card.title}</h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-white/80">{card.text}</p>
                </li>
              ))}
            </ul>
          </section>
        </ScrollReveal>

        {/* The range */}
        <section className="py-12 lg:py-24">
          <div className="grid gap-8 px-2 lg:grid-cols-2 lg:gap-16 lg:px-0">
            <h2 className="font-heading text-[24px] font-medium leading-[1.25] tracking-[-0.02em] lg:text-[34px]">{about.rangeText}</h2>
            <ul className="flex flex-wrap content-start gap-2">
              {categories.map((category) => (
                <li key={category._id}>
                  <Link
                    href={`/products/category/${category.slug.current}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-neutral-200 bg-white px-4 text-sm transition-colors hover:border-primary hover:bg-primary hover:text-white"
                  >
                    {category.sector}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <AboutImage
            src={about.rangeImageUrl}
            sizes="(max-width: 1400px) 100vw, 1400px"
            label="Laboratory furniture and equipment"
            className="mt-10 aspect-[4/3] w-full rounded-[24px] sm:aspect-[2/1] lg:mt-14 lg:aspect-[21/9]"
          />
        </section>

        {/* The approach */}
        <section className="grid items-center gap-8 pb-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:pb-24">
          <AboutImage src={about.approachImageUrl} label="Laboratory equipment" className="aspect-[4/3] w-full rounded-[24px]" />
          <div className="px-2 lg:px-0">
            <h2 className="font-heading text-[28px] font-medium leading-[1.2] tracking-[-0.03em] lg:text-[42px]">{about.approachHeading}</h2>
            <p className="mt-6 max-w-xl leading-relaxed text-neutral-600 lg:text-lg">{about.approachText}</p>
          </div>
        </section>

        {/* The ambition */}
        <section className="border-t border-neutral-200 px-2 py-12 lg:px-0 lg:py-20">
          <p className="max-w-[1080px] font-heading text-[24px] font-medium leading-[1.3] tracking-[-0.02em] lg:text-[40px]">{about.closingText}</p>
        </section>
      </main>
      <LetsBuildTogether />
      <Footer />
    </LenisWrapper>
  );
}
