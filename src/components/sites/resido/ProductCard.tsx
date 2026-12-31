import Link from "next/link";
import { CmsImage } from "@/components/CmsImage";
import { LogoMark } from "@/components/Logo";
import type { Product } from "@/types/sanity";

export type ProductCardData = Pick<Product, "_id" | "title" | "slug" | "category" | "imageUrl" | "overview">;

export function ProductCard({ product, eager }: { product: ProductCardData; eager?: boolean }) {
  return (
    <Link
      href={`/works/${product.slug.current}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-100 bg-white transition-[border-color,box-shadow] duration-300 hover:border-neutral-300 hover:shadow-[0_12px_32px_-12px_rgba(12,64,71,0.18)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-neutral-100">
        {product.imageUrl ? (
          <CmsImage
            src={product.imageUrl}
            alt={product.title}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 340px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-neutral-50 text-neutral-300">
            <LogoMark className="size-14" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-neutral-500">{product.category?.sector}</p>
        <h3 className="mt-1 font-heading text-lg font-medium leading-snug tracking-tight">{product.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-500">{product.overview}</p>
        <span className="mt-auto pt-4 font-heading text-sm font-medium text-primary group-hover:underline">
          View details
        </span>
      </div>
    </Link>
  );
}
