"use client";

import { Fragment, useRef } from "react";
import { CmsImage } from "@/components/CmsImage";
import * as m from "framer-motion/m";
import { useScroll, useTransform } from "framer-motion";
import type { HomePageContent } from "@/types/sanity";
import { ImagePlaceholder } from "./ImagePlaceholder";

function ScrollWord({ word, progress, range }: { word: string; progress: import("framer-motion").MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <m.span style={{ opacity }} className="inline-block mr-[0.3em]">
      {word}
    </m.span>
  );
}

function ScrollRevealText({
  text,
  className,
  colorSplit,
}: {
  text: string;
  className?: string;
  colorSplit?: number;
}) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "start 0.3"],
  });

  const words = text.split(" ");
  const splitAt = colorSplit ?? words.length;

  return (
    <h3 ref={containerRef} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <span key={i} className={i < splitAt ? "text-foreground" : "text-neutral-400"}>
            <ScrollWord word={word} progress={scrollYProgress} range={[start, end]} />
          </span>
        );
      })}
    </h3>
  );
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const cardArt = [
  // Target with an arrow in the centre
  <Fragment key="target">
    <circle cx="70" cy="78" r="52" className="fill-neutral-100" />
    <circle cx="70" cy="78" r="35" className="fill-white" />
    <circle cx="70" cy="78" r="18" className="fill-neutral-100" />
    <path d="M70 18v8M70 130v8M10 78h8M122 78h8" />
    <circle cx="70" cy="78" r="5" className="fill-brass stroke-brass" />
    <path d="M70 78l46-46" className="stroke-brass" />
    <path d="M114 34V18l16-14 3 11 11 3-14 16z" className="fill-brass-light" />
  </Fragment>,
  // Two pieces made to fit each other
  <Fragment key="puzzle">
    <path d="M22 50a6 6 0 0 1 6-6h12a11 11 0 1 1 16 0h16v20a11 11 0 1 1 0 16v24H28a6 6 0 0 1-6-6z" className="fill-primary" />
    <path d="M88 44h44a6 6 0 0 1 6 6v48a6 6 0 0 1-6 6h-11a11 11 0 1 1-16 0H88V80a11 11 0 1 0 0-16z" className="fill-neutral-100" />
    <path d="M80 30V14M91 32l8-12M69 32l-8-12" className="stroke-brass" />
  </Fragment>,
  // Checklist with a shield
  <Fragment key="checklist">
    <rect x="28" y="20" width="78" height="108" rx="9" className="fill-white" />
    <rect x="50" y="11" width="34" height="18" rx="6" className="fill-neutral-100" />
    <path d="M64 50h28M64 70h28M64 90h12" />
    <path d="M42 50l4 4 8-9M42 70l4 4 8-9M42 90l4 4 8-9" className="stroke-brass" />
    <path d="M112 76l24 9v18c0 16-10 26-24 32-14-6-24-16-24-32V85z" className="fill-primary" />
    <path d="M101 105l8 8 15-17" className="stroke-brass-light" />
  </Fragment>,
];

export function WhyChooseUs({ content }: { content: HomePageContent }) {
  return (
    <section id="why-sayaro" className="py-12 lg:py-20 scroll-mt-28">
      <div className="mx-auto max-w-[1400px] px-6">
        <m.div
          className="flex flex-col-reverse gap-4 lg:flex-row lg:items-start lg:justify-between"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <ScrollRevealText
            text={content.whyIntro ?? ""}
            className="max-w-3xl font-heading text-[24px] font-medium leading-tight tracking-tight lg:text-[40px]"
            colorSplit={6}
          />
          <h2 className="shrink-0 font-heading text-[36px] leading-[1.1] lg:text-[60px] font-medium tracking-[-0.04em]">
            Why Sayaro
          </h2>
        </m.div>

        {/* Row 1 — 3 text cards with large illustration icons */}
        <m.div
          className="mt-8 lg:mt-12 grid gap-6 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {content.whyCards.map((card, i) => (
            <m.div
              key={card.title}
              variants={staggerItem}
              whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
            >
              <div className="flex h-full flex-col rounded-2xl bg-white border border-neutral-100 p-6 lg:min-h-[360px] lg:p-8">
                <div className="flex flex-1 items-center justify-center">
                  <svg aria-hidden viewBox="0 0 160 146" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-32 w-auto stroke-primary lg:h-40">
                    {cardArt[i % cardArt.length]}
                  </svg>
                </div>
                <div className="mt-auto pt-8">
                  <h4 className="font-heading text-[20px] font-medium tracking-tight">
                    {card.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                    {card.text}
                  </p>
                </div>
              </div>
            </m.div>
          ))}
        </m.div>

        {/* Row 2 — 2 image cards with overlay text */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[3fr_2fr]">
          {content.whyImageCards.map((card, i) => (
            <m.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 * (i + 1), ease: [0.16, 1, 0.3, 1] as const }}
              whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
            >
              <div className="relative h-full overflow-hidden rounded-2xl border border-neutral-100 bg-white lg:h-[420px]">
                {card.imageUrl ? (
                  <CmsImage src={card.imageUrl} alt="" width={900} height={600} sizes="(max-width: 1024px) 100vw, 60vw" className="h-[220px] w-full object-cover lg:h-full" />
                ) : (
                  <ImagePlaceholder label={card.title} className="h-[180px] w-full lg:h-full" />
                )}
                <div className="p-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-10 lg:bg-linear-to-t lg:from-primary lg:via-primary/80 lg:to-transparent lg:p-8 lg:pt-24">
                  <h4 className="font-heading text-[22px] font-medium tracking-tight text-foreground lg:text-white">
                    {card.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-500 max-w-md lg:text-white/85">
                    {card.text}
                  </p>
                </div>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
