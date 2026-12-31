import { notFound } from "next/navigation";
import { ProductListing } from "@/components/sites/resido/ProductListing";
import type { BrowserProduct } from "@/components/sites/resido/ProductBrowser";
import { client } from "@/lib/sanity";
import { industryQuery, productsQuery } from "@/lib/sanity-queries";
import type { Industry } from "@/types/sanity";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const industries = await client.fetch<Pick<Industry, "slug">[]>(`*[_type == "industry"] { slug }`);
  return industries.map((ind) => ({ slug: ind.slug.current }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [category, products] = await Promise.all([
    client.fetch<Industry | null>(industryQuery, { slug }),
    client.fetch<BrowserProduct[]>(productsQuery),
  ]);
  if (!category) notFound();

  return (
    <ProductListing
      title={category.sector}
      text={category.description}
      products={products}
      categoryId={category._id}
    />
  );
}
