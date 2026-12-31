import { CmsImage } from "@/components/CmsImage";
import { LenisWrapper } from "@/components/sites/resido/LenisWrapper";
import { Header } from "@/components/ui/header-2";
import { Footer } from "@/components/sites/resido/Footer";
import { PageHero } from "@/components/sites/resido/PageHero";
import { ScrollReveal } from "@/components/sites/resido/ScrollReveal";
import { ImagePlaceholder } from "@/components/sites/resido/ImagePlaceholder";
import { LetsBuildTogether } from "@/components/sites/resido/LetsBuildTogether";
import { getAboutPage } from "@/lib/site-content";
import { PillButton } from "@/components/sites/resido/PillButton";

function AboutImage({ src, label, className, sizes = "(max-width: 1024px) 100vw, 50vw" }: { src?: string; label: string; className: string; sizes?: string }) {
  return src ? (
    <CmsImage src={src} alt="" width={1400} height={900} sizes={sizes} className={`${className} object-cover`} />
  ) : (
    <ImagePlaceholder label={label} className={className} />
  );
}

export default async function AboutPage() {
  const about = await getAboutPage();

  return (
    <LenisWrapper>
      <Header />
      <main>
        <PageHero
          label="About"
          title={about.title}
        />

        {/* Belief + Image — asymmetric two-column */}
        <section className="py-10 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6">
            <ScrollReveal>
              <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
                <div>
                  <p className="font-heading text-[24px] font-medium leading-[1.4] tracking-tight text-foreground lg:text-[36px]">
                    {about.introHeading}
                  </p>
                  <p className="mt-8 max-w-lg text-[16px] leading-[1.8] text-neutral-500">
                    {about.introText}
                  </p>
                </div>
                <div className="overflow-hidden rounded-2xl border border-neutral-100">
                  <AboutImage
                    src={about.introImageUrl}
                    label="Laboratory workspace"
                    className="aspect-[4/3] w-full"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Three insight cards */}
        <section className="pb-10 lg:pb-28">
          <div className="mx-auto max-w-[1400px] px-6">
            <ScrollReveal>
              <div className="grid gap-5 md:grid-cols-3">
                {about.cards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-neutral-100 bg-white p-6 lg:p-8"
                  >
                    <div className="mb-6 h-[3px] w-10 rounded-full bg-brass" />
                    <p className="font-heading text-[18px] font-medium leading-snug tracking-tight text-foreground lg:text-[20px]">
                      {card.title}
                    </p>
                    <p className="mt-4 text-[15px] leading-[1.7] text-neutral-500">
                      {card.text}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Full-width image card with overlay text */}
        <section className="pb-10 lg:pb-28">
          <div className="mx-auto max-w-[1400px] px-6">
            <ScrollReveal>
              <div className="relative overflow-hidden rounded-2xl border border-neutral-100">
                <AboutImage
                  src={about.rangeImageUrl}
                  sizes="(max-width: 1400px) 100vw, 1400px"
                  label="Sayaro manufacturing facility"
                  className="aspect-[16/9] w-full lg:aspect-[21/9]"
                />
                <div className="bg-white p-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:bg-transparent lg:bg-gradient-to-t lg:from-white/95 lg:to-transparent lg:p-12 lg:pt-28">
                  <p className="max-w-2xl font-heading text-[20px] font-medium leading-snug tracking-tight text-foreground lg:text-[28px]">
                    {about.rangeText}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Two-column: image + text card */}
        <section className="pb-10 lg:pb-28">
          <div className="mx-auto max-w-[1400px] px-6">
            <ScrollReveal>
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="overflow-hidden rounded-2xl border border-neutral-100">
                  <AboutImage
                    src={about.approachImageUrl}
                    label="Quality testing process"
                    className="aspect-[4/3] w-full"
                  />
                </div>
                <div className="flex flex-col justify-center rounded-2xl border border-neutral-100 bg-white p-6 lg:p-12">
                  <p className="font-heading text-[22px] font-medium leading-snug tracking-tight text-foreground lg:text-[28px]">
                    {about.approachHeading}
                  </p>
                  <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-neutral-500">
                    {about.approachText}
                  </p>
                  <div className="mt-8">
                    <PillButton href="/contact" variant="primary">
                      Get in touch
                    </PillButton>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Ambition pull-quote */}
        <section className="py-10 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6">
            <ScrollReveal>
              <div className="flex gap-6 lg:gap-10">
                <div className="hidden w-[3px] shrink-0 rounded-full bg-brass lg:block" />
                <div className="max-w-4xl">
                  <p className="font-heading text-[24px] font-medium leading-[1.35] tracking-tight text-foreground lg:text-[40px]">
                    {about.closingText}
                  </p>
                  <p className="mt-8 font-heading text-[16px] tracking-tight text-neutral-400 lg:text-[18px]">
                    Sayaro Scientific Instruments
                  </p>
                  <p className="font-heading text-[14px] tracking-tight text-neutral-400 lg:text-[16px]">
                    Equipping Laboratories. Enabling Possibilities.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <LetsBuildTogether />
      </main>
      <Footer />
    </LenisWrapper>
  );
}
