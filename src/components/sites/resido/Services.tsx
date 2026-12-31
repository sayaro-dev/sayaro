import Link from "next/link";
import { CmsImage } from "@/components/CmsImage";
import type { Service } from "@/types/sanity";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { PillButton } from "./PillButton";

export function Services({ services }: { services: Service[] }) {
  if (services.length === 0) {
    return null;
  }

  return (
    <section id="products" className="scroll-mt-28 py-12 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-6">
        <div className="flex flex-col gap-4 px-2 lg:flex-row lg:items-end lg:justify-between lg:px-0">
          <h2 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.04em] lg:text-[60px]">
            What We Offer
          </h2>
          <PillButton href="/contact" className="self-start lg:self-auto">Request a Quote</PillButton>
        </div>

        {/* Each card sticks a little lower than the last, so scrolling opens the next one and leaves a stack of titles.
            The space below shrinks by the same step, so the whole stack scrolls away together.
            Short screens get a plain list: a card taller than the screen would be covered before it is read. */}
        <ol className="mt-8 flex flex-col lg:mt-12">
          {services.map((service, i) => (
            <li
              key={service._id}
              style={{ "--i": i, "--below": services.length - 1 - i } as React.CSSProperties}
              className="mb-[calc(16px+var(--below)*10px)] top-[calc(84px+var(--i)*10px)] overflow-hidden rounded-[24px] border border-neutral-200 bg-white shadow-[0_-12px_32px_-20px_rgba(12,64,71,0.25)] focus-within:z-10 lg:mb-[calc(24px+var(--below)*56px)] lg:top-[calc(100px+var(--i)*56px)] [@media(min-height:640px)]:sticky"
            >
              <h3 className="flex min-h-14 items-center px-5 font-heading text-[22px] font-medium tracking-tight lg:px-8 lg:text-[24px]">
                {service.title}
              </h3>
              <div className="flex flex-col gap-5 px-5 pb-5 lg:h-[330px] lg:flex-row-reverse lg:gap-12 lg:px-8 lg:pb-8">
                <div className="h-44 shrink-0 overflow-hidden rounded-2xl lg:h-full lg:w-1/2">
                  {service.imageUrl ? (
                    <CmsImage
                      src={service.imageUrl}
                      alt=""
                      width={1000}
                      height={750}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <ImagePlaceholder label={service.title} className="h-full w-full" />
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-5 lg:justify-between lg:pt-4">
                  <p className="max-w-lg leading-relaxed text-neutral-600 lg:text-lg">{service.description}</p>
                  {service.categories.length > 0 && (
                    <ul className="flex flex-wrap gap-2">
                      {service.categories.map((category) => (
                        <li key={category._id}>
                          <Link
                            href={`/products/category/${category.slug.current}`}
                            className="inline-flex min-h-11 items-center rounded-full border border-neutral-200 px-4 text-sm transition-colors hover:border-primary hover:bg-primary hover:text-white"
                          >
                            {category.sector}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
