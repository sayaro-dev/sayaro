import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/ui/header-2";
import { Footer } from "@/components/sites/resido/Footer";
import { LenisWrapper } from "@/components/sites/resido/LenisWrapper";
import { PageHero } from "@/components/sites/resido/PageHero";
import { ProductCard } from "@/components/sites/resido/ProductCard";
import { PillButton } from "@/components/sites/resido/PillButton";
import { LetsBuildTogether } from "@/components/sites/resido/LetsBuildTogether";
import { client } from "@/lib/sanity";
import { industryQuery, productsByIndustryQuery } from "@/lib/sanity-queries";
import type { Industry, Product } from "@/types/sanity";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const industries = await client.fetch<Pick<Industry, "slug">[]>(`*[_type == "industry"] { slug }`);
  return industries.map((ind) => ({ slug: ind.slug.current }));
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = await client.fetch<Industry | null>(industryQuery, { slug });
  if (!industry) notFound();

  const relevantProducts = await client.fetch<Product[]>(productsByIndustryQuery, { slug });

  return (
    <LenisWrapper>
      <Header />
      <main>
        <PageHero
          label="Product category"
          title={industry.sector}
          subtitle={industry.description}
        />

        {/* Products for this industry */}
        <section className="py-10 lg:py-20">
          <div className="mx-auto max-w-[1400px] px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-heading text-[28px] font-medium tracking-tight lg:text-[36px]">
                  Products
                </h2>
                <p className="mt-2 text-neutral-500">
                  {relevantProducts.length}{" "}
                  {relevantProducts.length === 1 ? "product" : "products"} in this category
                </p>
              </div>
              <PillButton variant="primary" href="/contact" className="self-start sm:self-auto">
                Request a Quote
              </PillButton>
            </div>

            <div className="mt-8 lg:mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relevantProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            <div className="mt-10 text-center lg:mt-16">
              <Link
                href="/works"
                className="inline-block py-2 font-heading text-sm font-medium text-primary hover:underline"
              >
                Back to all categories
              </Link>
            </div>
          </div>
        </section>

        <LetsBuildTogether />
      </main>
      <Footer />
    </LenisWrapper>
  );
}
