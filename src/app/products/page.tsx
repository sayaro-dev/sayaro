import { ProductListing } from "@/components/sites/resido/ProductListing";
import type { BrowserProduct } from "@/components/sites/resido/ProductBrowser";
import { client } from "@/lib/sanity";
import { productsQuery } from "@/lib/sanity-queries";

export const revalidate = 60;

export default async function ProductsPage() {
  const products = await client.fetch<BrowserProduct[]>(productsQuery);
  return (
    <ProductListing
      title="Our Products"
      text="Browse the full range, or pick a category to narrow it down."
      products={products}
    />
  );
}
