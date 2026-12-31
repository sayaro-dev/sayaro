import { notFound } from "next/navigation";
import Link from "next/link";
import { CmsImage } from "@/components/CmsImage";
import { Header } from "@/components/ui/header-2";
import { Footer } from "@/components/sites/resido/Footer";
import { LenisWrapper } from "@/components/sites/resido/LenisWrapper";
import { LetsBuildTogether } from "@/components/sites/resido/LetsBuildTogether";
import { PillButton } from "@/components/sites/resido/PillButton";
import { Markdown } from "@/components/Markdown";
import { client } from "@/lib/sanity";
import { productQuery, productsByIndustryRefQuery } from "@/lib/sanity-queries";
import type { Product } from "@/types/sanity";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const products = await client.fetch<Pick<Product, "slug">[]>(`*[_type == "product"] { slug }`);
  return products.map((product) => ({
    slug: product.slug.current,
  }));
}

function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      className="shrink-0 mt-0.5"
    >
      <path
        d="M16.667 5L7.5 14.167 3.333 10"
        stroke="#B98A4B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DotIcon() {
  return <span className="mt-2 block size-1.5 shrink-0 rounded-full bg-neutral-400" />;
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await client.fetch<Product | null>(productQuery, { slug });

  if (!product) {
    notFound();
  }

  const relatedProducts = await client.fetch<Product[]>(
    productsByIndustryRefQuery,
    { industryId: product.category?._id }
  );

  const fallbackRelated = relatedProducts
    .filter((p) => p.slug.current !== slug)
    .slice(0, 2);

  const applications = product.applications || [];
  const specifications = product.specifications || [];
  const quickFacts = product.quickFacts || [];

  return (
    <LenisWrapper>
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-background pb-4 pt-10 lg:pb-8 lg:pt-32">
          <div className="mx-auto max-w-[1400px] px-6">
            <Link
              href="/works"
              className="inline-flex items-center gap-1.5 py-2 font-heading text-xs uppercase tracking-wider text-neutral-400 hover:text-neutral-600 transition-colors"
            >
              <span>&larr;</span> All Products
            </Link>

            <h1 className="mt-6 font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.04em] lg:text-[60px]">
              {product.title}
            </h1>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-neutral-500">
              {product.overview}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-primary px-4 py-1.5 font-heading text-sm text-white">
                {product.category?.sector}
              </span>
              {product.featured && (
                <span className="font-heading text-sm text-neutral-400">
                  Featured Product
                </span>
              )}
            </div>
          </div>
        </section>

        <section className="pb-12 pt-4 lg:pb-20 lg:pt-8">
          <div className="mx-auto max-w-[1400px] px-6">
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-neutral-100 bg-white">
                {product.imageUrl ? (
                  <CmsImage
                    src={product.imageUrl}
                    alt={product.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-4"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-neutral-400">
                    {product.title}
                  </div>
                )}
              </div>

              {specifications.length > 0 && (
                <div className="rounded-2xl bg-white p-6 lg:p-8">
                  <h2 className="font-heading text-xl font-medium tracking-tight">
                    Specifications
                  </h2>
                  <dl className="mt-4 divide-y divide-neutral-200">
                    {specifications.map((spec) => (
                      <div key={spec.key} className="grid grid-cols-[2fr_3fr] gap-4 py-3 text-sm">
                        <dt className="text-neutral-500">{spec.key}</dt>
                        <dd className="font-medium [overflow-wrap:anywhere]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:mt-8 lg:grid-cols-3 lg:gap-8">
              {product.description && (
                <div className="min-w-0 rounded-2xl bg-white p-6 lg:col-span-2 lg:p-10">
                  <Markdown>{product.description}</Markdown>
                </div>
              )}

              {(applications.length > 0 || quickFacts.length > 0) && (
                <div className="grid gap-6 lg:gap-8">
                  {applications.length > 0 && (
                    <div className="rounded-2xl bg-white p-6 lg:p-8">
                      <h2 className="font-heading text-xl font-medium tracking-tight">
                        Ideal For
                      </h2>
                      <ul className="mt-4 space-y-3">
                        {applications.map((app) => (
                          <li key={app} className="flex items-start gap-3">
                            <DotIcon />
                            <span className="text-sm leading-relaxed text-neutral-600">{app}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {quickFacts.length > 0 && (
                    <div className="rounded-2xl bg-white p-6 lg:p-8">
                      <h2 className="font-heading text-xl font-medium tracking-tight">
                        Quick Facts
                      </h2>
                      <ul className="mt-4 space-y-3">
                        {quickFacts.map((fact) => (
                          <li key={fact} className="flex items-start gap-3">
                            <CheckIcon />
                            <span className="text-sm text-neutral-700">{fact}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Inline CTA */}
            <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl bg-background p-6 text-center lg:p-10">
              <h3 className="font-heading text-2xl font-medium tracking-tight">
                Interested in the {product.title}?
              </h3>
              <p className="text-sm text-neutral-500">
                Share your requirements and our team will get back to you.
              </p>
              <PillButton href="/contact" variant="primary">
                Request a Quote
              </PillButton>
            </div>

            {/* Related products */}
            {fallbackRelated.length > 0 && (
              <div className="mt-12 lg:mt-20">
                <h2 className="font-heading text-2xl font-medium tracking-tight">
                  Related Products
                </h2>
                <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
                  {fallbackRelated.map((related) => (
                    <Link
                      key={related._id}
                      href={`/works/${related.slug.current}`}
                      className="group"
                    >
                      <div className="relative aspect-[5/3] overflow-hidden rounded-2xl border border-neutral-100">
                        {related.imageUrl ? (
                          <CmsImage
                            src={related.imageUrl}
                            alt={related.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-neutral-400">
                            {related.title}
                          </div>
                        )}
                      </div>
                      <h4 className="mt-4 font-heading text-xl font-medium tracking-tight">
                        {related.title}
                      </h4>
                      <p className="mt-1 font-heading text-sm text-neutral-500">
                        {related.category?.sector}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <LetsBuildTogether />
      </main>

      <Footer />
    </LenisWrapper>
  );
}
