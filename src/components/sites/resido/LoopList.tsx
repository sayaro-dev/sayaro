"use client";

import { useEffect, useRef } from "react";

const SPEED = 30; // pixels a second
const REST_MS = 2500;

/**
 * A row that drifts and can be swiped without end below the lg breakpoint; a plain row above it.
 * The items must be rendered twice, with the second set hidden from lg up.
 */
export function LoopList({ children, ...props }: React.ComponentProps<"ul">) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let position = list.scrollLeft;
    let restUntil = 0;

    function step(now: number) {
      frame = requestAnimationFrame(step);
      const elapsed = Math.min(now - last, 100);
      last = now;
      const { children: items, scrollLeft } = list!;
      const first = items[0] as HTMLElement;
      const copy = items[items.length / 2] as HTMLElement;
      // Distance from an item to its copy; not positive when the copies are hidden
      const loop = copy.offsetLeft - first.offsetLeft;
      if (loop <= 0) return;

      // Moved by the visitor, not by us: follow, and wait before drifting again
      if (Math.abs(scrollLeft - position) > 2) {
        position = scrollLeft;
        restUntil = Math.max(restUntil, now + REST_MS);
      } else if (now > restUntil && !still.matches && !list!.querySelector(":focus-visible")) {
        position += (SPEED * elapsed) / 1000;
      }
      if (position >= loop) position -= loop;
      else if (position <= 0) position += loop;
      if (position !== scrollLeft) list!.scrollLeft = position;
    }

    const hold = () => (restUntil = Infinity);
    const release = () => (restUntil = performance.now() + REST_MS);
    list.addEventListener("pointerdown", hold);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    });
    if (list.children.length) observer.observe(list);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      list.removeEventListener("pointerdown", hold);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, []);

  return (
    <ul ref={ref} {...props}>
      {children}
    </ul>
  );
}
