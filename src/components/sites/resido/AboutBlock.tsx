"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import type { HomePageContent } from "@/types/sanity";
import { LogoMark } from "@/components/Logo";
import { PersonPhoto } from "./ContactPerson";

function AnimatedCounter({
  target,
  suffix,
  duration = 2000,
  className,
}: {
  target: number;
  suffix: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [value, setValue] = useState(0);

  const animate = useCallback(() => {
    const start = performance.now();

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) * (1 - progress);
      setValue(Math.round(eased * target));

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }, [target, duration]);

  useEffect(() => {
    if (isInView) {
      animate();
    }
  }, [isInView, animate]);

  return (
    <div ref={ref} className={className ?? "font-heading text-[48px] lg:text-[60px] font-medium tracking-tight leading-none"}>
      {value.toLocaleString()}
      {suffix}
    </div>
  );
}

function ScrollWord({ word, progress, range }: { word: string; progress: import("framer-motion").MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.3em]">
      {word}
    </motion.span>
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

export function AboutBlock({ content }: { content: HomePageContent }) {
  const { personName, personRole } = useSiteSettings();

  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="flex flex-col lg:mt-10 lg:flex-row gap-10 lg:gap-16">
          <motion.div
            className="lg:w-[45%] flex flex-col"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <blockquote className="font-heading text-[18px] lg:text-[22px] font-medium tracking-tight leading-snug">
                &ldquo;{content.quote}&rdquo;
              </blockquote>
              <div className="hidden h-16 w-px shrink-0 bg-neutral-300 sm:block" />
              <div className="flex items-center gap-3 shrink-0">
                <PersonPhoto className="size-12" />
                <div>
                  <p className="font-heading text-sm font-medium">{personName}</p>
                  <p className="text-xs text-neutral-500">{personRole && `${personRole}, `}Sayaro</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-1 flex-col gap-3 lg:gap-5">
              {content.stats.map((c) => (
                <div key={c.label} className="rounded-xl bg-white p-5 lg:p-6 flex flex-1 items-center gap-6">
                  <div className="shrink-0">
                    <AnimatedCounter
                      target={c.value}
                      suffix={c.suffix ?? ""}
                      className="font-heading text-[40px] lg:text-[48px] font-medium tracking-tight leading-none"
                    />
                  </div>
                  <p className="text-base text-neutral-500">{c.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="lg:w-[55%] flex"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <div className="flex-1 rounded-2xl bg-white p-6 lg:p-10 flex flex-col justify-center">
              <ScrollRevealText
                text={content.statement ?? ""}
                className="font-heading text-[26px] lg:text-[42px] font-medium tracking-tight leading-[1.15]"
                colorSplit={11}
              />

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <div className="flex size-16 sm:size-[100px] shrink-0 items-center justify-center rounded-xl bg-primary">
                  <LogoMark className="size-10 text-brass-light sm:size-[60px]" />
                </div>
                <p className="text-neutral-500 text-[15px] leading-relaxed">
                  {content.statementText}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
