import { CmsImage } from "@/components/CmsImage";
import { PillButton } from "@/components/sites/resido/PillButton";
import type { HomePageContent } from "@/types/sanity";

export function Hero({ content }: { content: HomePageContent }) {
  return (
    <section className="px-4 pt-10 lg:px-6 lg:pt-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-6 px-2 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:px-6">
          <h1 className="max-w-[820px] text-balance font-heading text-[clamp(32px,9.6vw,38px)] font-medium leading-[1.05] tracking-[-0.04em] lg:text-[clamp(52px,5vw,72px)]">
            {content.heroTitle}
          </h1>

          <div className="lg:w-[410px] lg:shrink-0">
            <p className="text-base leading-relaxed text-neutral-600">
              {content.heroText}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PillButton href="/works">Explore products</PillButton>
              <PillButton
                href="/contact"
                variant="secondary"
                className="border border-neutral-300"
              >
                Discuss your requirement
              </PillButton>
            </div>
          </div>
        </div>

        {/* The hard gradient stop is the floor line the equipment stands on */}
        <ul
          aria-label="Product families"
          tabIndex={0}
          className="scrollbar-hide mt-8 flex items-end gap-10 overflow-x-auto rounded-[24px] bg-[linear-gradient(to_top,var(--color-neutral-300)_128px,var(--color-neutral-200)_128px)] px-6 pb-6 pt-8 lg:mt-8 lg:justify-between lg:gap-6 lg:px-12"
        >
          {content.heroProducts.map((item, i) => (
            <li
              key={item.name}
              className="flex shrink-0 flex-col items-center"
            >
              <div
                className="relative motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-8 motion-safe:duration-700 motion-safe:fill-mode-both"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-1 bottom-0 h-3 rounded-full bg-foreground/25 blur-md"
                />
                <CmsImage
                  src={item.imageUrl}
                  alt=""
                  width={480}
                  height={480}
                  loading="eager"
                  style={{ height: item.height ?? 260 }}
                  className="relative w-auto max-w-none"
                />
              </div>
              <div className="mt-6 whitespace-nowrap text-center">
                <p className="font-heading text-base font-medium tracking-tight">
                  {item.name}
                </p>
                <p className="mt-0.5 text-sm text-neutral-600">
                  {item.examples}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
