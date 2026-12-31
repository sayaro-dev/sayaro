import Link from "next/link";
import { CmsImage } from "@/components/CmsImage";
import { LogoMark } from "@/components/Logo";
import type { Product } from "@/types/sanity";

export type ProductCardData = Pick<Product, "_id" | "title" | "slug" | "category" | "imageUrl">;

export function ProductCard({ product, eager }: { product: ProductCardData; eager?: boolean }) {
  return (
    <Link
      href={`/products/${product.slug.current}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-100 bg-white transition-[border-color,box-shadow] duration-300 hover:border-neutral-300 hover:shadow-[0_12px_32px_-12px_rgba(12,64,71,0.18)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-neutral-100">
        {product.imageUrl ? (
          <CmsImage
            src={product.imageUrl}
            alt=""
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(max-width: 768px) 50vw, 340px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-neutral-50 text-neutral-300">
            <LogoMark className="size-10 lg:size-14" />
          </div>
        )}
      </div>
      <h3 className="p-4 font-heading text-[15px] font-medium leading-snug tracking-tight group-hover:underline lg:p-5 lg:text-lg">
        {product.title}
      </h3>
    </Link>
  );
}
