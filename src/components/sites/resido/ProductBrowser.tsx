"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ProductCard, type ProductCardData } from "./ProductCard";

export type BrowserProduct = ProductCardData & { alsoIn?: string[] };

export function ProductBrowser({ products }: { products: BrowserProduct[] }) {
  const [selected, setSelected] = useState("");
  const top = useRef<HTMLDivElement>(null);

  const inCategory = (id: string) =>
    products.filter((p) => !id || p.category?._id === id || p.alsoIn?.includes(id));

  // Built from the products, so a category with nothing in it never shows up as a filter
  const names = new Map(products.flatMap((p) => (p.category ? [[p.category._id, p.category.sector] as const] : [])));
  const filters = [
    { id: "", name: "All products", count: products.length },
    ...[...names]
      .sort(([, a], [, b]) => a.localeCompare(b))
      .map(([id, name]) => ({ id, name, count: inCategory(id).length })),
  ];
  const shown = inCategory(selected);

  function select(id: string) {
    setSelected(id);
    // A shorter list would leave someone who had scrolled down looking at the footer
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView();
  }

  return (
    <div ref={top} className="scroll-mt-28 lg:grid lg:grid-cols-[290px_1fr] lg:items-start lg:gap-8">
      <label className="block lg:hidden">
        <span className="text-sm text-neutral-500">Category</span>
        <select
          value={selected}
          onChange={(event) => select(event.target.value)}
          className="mt-1.5 h-12 w-full rounded-xl border border-neutral-200 bg-white px-4 text-base"
        >
          {filters.map(({ id, name, count }) => (
            <option key={id} value={id}>
              {name} ({count})
            </option>
          ))}
        </select>
      </label>

      <div
        role="group"
        aria-label="Filter by category"
        data-lenis-prevent
        className="sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto [scrollbar-width:thin] rounded-2xl border border-neutral-100 bg-white p-2 lg:block"
      >
        {filters.map(({ id, name, count }) => (
          <button
            key={id}
            type="button"
            aria-pressed={selected === id}
            onClick={() => select(id)}
            className={cn(
              "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-1.5 text-left text-sm transition-colors",
              selected === id ? "bg-primary text-white" : "text-neutral-600 hover:bg-neutral-50",
            )}
          >
            {name}
            <span className={selected === id ? "text-white/70" : "text-neutral-400"}>{count}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 lg:mt-0">
        <p aria-live="polite" className="text-sm text-neutral-500">
          {shown.length} {shown.length === 1 ? "product" : "products"}
        </p>
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((product, i) => (
            <li key={product._id}>
              <ProductCard product={product} eager={i < 3} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
