import { Header } from "@/components/ui/header-2";
import { Footer } from "@/components/sites/resido/Footer";
import { LenisWrapper } from "@/components/sites/resido/LenisWrapper";
import { PillButton } from "@/components/sites/resido/PillButton";
import { LetsBuildTogether } from "@/components/sites/resido/LetsBuildTogether";
import { ProductBrowser, type BrowserProduct } from "@/components/sites/resido/ProductBrowser";
import { client } from "@/lib/sanity";
import { productsQuery } from "@/lib/sanity-queries";

export const revalidate = 60;

export default async function WorksPage() {
  const products = await client.fetch<BrowserProduct[]>(productsQuery);
  return (
    <LenisWrapper>
      <Header />

      <main>
        <section className="pb-12 pt-14 lg:pb-20 lg:pt-32">
          <div className="mx-auto max-w-[1400px] px-6">
            {/* Header */}
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h1 className="font-heading text-[40px] font-medium tracking-[-0.04em] lg:text-[60px]">
                  Industries We Serve
                </h1>
                <p className="mt-4 text-lg text-neutral-500">
                  From academic research to industrial quality control, our
                  instruments support laboratories across every sector.
                </p>
              </div>

              <PillButton variant="primary" href="/contact">
                Request a Quote
              </PillButton>
            </div>

            <div className="mt-8 lg:mt-14">
              <ProductBrowser products={products} />
            </div>
          </div>
        </section>

        <LetsBuildTogether />
      </main>

      <Footer />
    </LenisWrapper>
  );
}
