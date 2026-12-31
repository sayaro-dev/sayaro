import { Header } from "@/components/ui/header-2";
import { Footer } from "./Footer";
import { LenisWrapper } from "./LenisWrapper";
import { LetsBuildTogether } from "./LetsBuildTogether";
import { PillButton } from "./PillButton";
import { ProductBrowser, type BrowserProduct } from "./ProductBrowser";

/** The page behind /products and every /products/category/… */
export function ProductListing({
  title,
  text,
  products,
  categoryId,
}: {
  title: string;
  text?: string;
  products: BrowserProduct[];
  categoryId?: string;
}) {
  return (
    <LenisWrapper>
      <Header />

      <main>
        <section className="pb-12 pt-8 lg:pb-20 lg:pt-10">
          <div className="mx-auto max-w-[1400px] px-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h1 className="font-heading text-[36px] font-medium leading-[1.1] tracking-[-0.04em] lg:text-[48px]">
                  {title}
                </h1>
                {text && <p className="mt-2 text-neutral-500 lg:text-lg">{text}</p>}
              </div>

              <PillButton variant="primary" href="/contact" className="hidden shrink-0 lg:inline-flex">
                Request a Quote
              </PillButton>
            </div>

            <div className="mt-6">
              <ProductBrowser products={products} categoryId={categoryId} />
            </div>
          </div>
        </section>

        <LetsBuildTogether />
      </main>

      <Footer />
    </LenisWrapper>
  );
}
