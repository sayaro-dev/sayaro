"use client";

import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Dropdown, dropdownItem } from "./Dropdown";
import { ProductCard, type ProductCardData } from "./ProductCard";

export type BrowserProduct = ProductCardData & { alsoIn?: string[] };

const sorts = [
  { id: "featured", name: "Featured first" },
  { id: "az", name: "Name A–Z" },
  { id: "za", name: "Name Z–A" },
];

export function ProductBrowser({ products, categoryId = "" }: { products: BrowserProduct[]; categoryId?: string }) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  const inCategory = (id: string) =>
    products.filter((p) => !id || p.category?._id === id || p.alsoIn?.includes(id));

  // Built from the products, so a category with nothing in it never shows up as a filter
  const categories = new Map(products.flatMap((p) => (p.category ? [[p.category._id, p.category] as const] : [])));
  const filters = [
    { id: "", name: "All products", href: "/products", count: products.length },
    ...[...categories.values()]
      .sort((a, b) => a.sector.localeCompare(b.sector))
      .map((c) => ({
        id: c._id,
        name: c.sector,
        href: `/products/category/${c.slug.current}`,
        count: inCategory(c._id).length,
      })),
  ];

  // A search always covers every category
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const active = words.length ? "" : categoryId;
  const shown = inCategory(active).filter((p) => {
    const text = `${p.title} ${p.category?.sector ?? ""}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  // The products arrive with featured ones first
  if (sort !== "featured") shown.sort((a, b) => a.title.localeCompare(b.title) * (sort === "az" ? 1 : -1));

  return (
    <div>
      <div className="relative grid grid-cols-2 gap-3 lg:grid-cols-[1fr_220px]">
        <div className="relative col-span-2 lg:col-span-1">
          <Search aria-hidden className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-neutral-500" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search all products"
            aria-label="Search all products"
            className="h-[52px] w-full rounded-full border border-neutral-200 bg-white pl-13 pr-5 text-base transition-colors placeholder:text-neutral-500 hover:border-neutral-300"
          />
        </div>

        <Dropdown label="Category" value={filters.find((f) => f.id === active)?.name ?? "Category"} className="lg:hidden">
          {filters.map(({ id, name, href, count }) => (
            <li key={id}>
              <Link
                href={href}
                onClick={() => setSearch("")}
                aria-current={active === id ? "page" : undefined}
                className={dropdownItem(active === id)}
              >
                {name}
                <span className={active === id ? "text-white/70" : "text-neutral-500"}>{count}</span>
              </Link>
            </li>
          ))}
        </Dropdown>

        <Dropdown label="Sort" value={sorts.find((s) => s.id === sort)!.name} className="lg:relative">
          {sorts.map(({ id, name }) => (
            <li key={id}>
              <button type="button" aria-pressed={sort === id} onClick={() => setSort(id)} className={dropdownItem(sort === id)}>
                {name}
              </button>
            </li>
          ))}
        </Dropdown>
      </div>

      <nav aria-label="Product categories" className="mt-4 hidden flex-wrap gap-2 lg:flex">
        {filters.map(({ id, name, href, count }) => (
          <Link
            key={id}
            href={href}
            onClick={() => setSearch("")}
            aria-current={active === id ? "page" : undefined}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors",
              active === id
                ? "border-primary bg-primary text-white"
                : "border-neutral-200 bg-white text-neutral-600 hover:border-primary hover:text-primary",
            )}
          >
            {name}
            <span className={active === id ? "text-white/70" : "text-neutral-500"}>{count}</span>
          </Link>
        ))}
      </nav>

      <p aria-live="polite" className="mt-5 text-sm text-neutral-500">
        {shown.length} {shown.length === 1 ? "product" : "products"}
        {words.length > 0 && ` for “${search.trim()}” in all categories`}
      </p>
      {shown.length === 0 && (
        <p className="mt-4 rounded-2xl bg-white p-6 text-neutral-600">
          {words.length > 0 ? "Try a shorter word, or pick a category." : "No products here yet."}
        </p>
      )}
      <ul className="mt-3 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
        {shown.map((product, i) => (
          <li key={product._id}>
            <ProductCard product={product} eager={i < 4} />
          </li>
        ))}
      </ul>
    </div>
  );
}
