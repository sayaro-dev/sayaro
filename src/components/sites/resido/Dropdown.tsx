"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** A button that opens a list of links or buttons; picking one closes it. Small on purpose: every shopper downloads it. */
export function Dropdown({
  label,
  value,
  className,
  buttonClassName,
  children,
}: {
  label: string;
  value: string;
  className?: string;
  buttonClassName?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className={cn("min-w-0", className)}>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={cn(
          "flex h-[52px] w-full items-center justify-between gap-2 rounded-full border bg-white pl-5 pr-4 text-left text-[15px] transition-colors",
          open ? "border-primary" : "border-neutral-200 hover:border-neutral-300",
          buttonClassName,
        )}
      >
        <span className="truncate">
          <span className="sr-only">{label}: </span>
          {value}
        </span>
        <ChevronDown
          aria-hidden
          className={cn("size-4 shrink-0 text-neutral-500 transition-transform motion-reduce:transition-none", open && "rotate-180")}
        />
      </button>
      {open && (
        <ul
          aria-label={label}
          data-lenis-prevent
          onClick={() => {
            setOpen(false);
            trigger.current?.focus();
          }}
          className="absolute inset-x-0 top-full z-30 mt-2 max-h-[min(60dvh,440px)] overflow-y-auto overscroll-contain rounded-2xl border border-neutral-200 bg-white p-2 shadow-[0_24px_48px_-16px_rgba(12,64,71,0.28)]"
        >
          {children}
        </ul>
      )}
    </div>
  );
}

/** Classes for the link or button inside each item */
export const dropdownItem = (selected: boolean) =>
  cn(
    "flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-4 py-2 text-left text-[15px] transition-colors",
    selected ? "bg-primary text-white" : "text-foreground hover:bg-neutral-100",
  );
