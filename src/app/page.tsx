import { Suspense } from "react";
import { AllProductsSection } from "@/components/AllProductsSection";
import { HeroBanner } from "@/components/HeroBanner";
import { ProductCard } from "@/components/ProductCard";
import { ProductGridSkeleton } from "@/components/ProductGridSkeleton";
import { getProducts } from "@/lib/bazardor";

async function HomeProductSections() {
  const products = await getProducts();

  const risers = [...products]
    .filter((p) => p.change.dir === "up")
    .sort((a, b) => b.change.pct - a.change.pct)
    .slice(0, 6);

  const fallers = [...products]
    .filter((p) => p.change.dir === "down")
    .sort((a, b) => a.change.pct - b.change.pct)
    .slice(0, 6);

  return (
    <>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-8">
        {/* Section A: Today's Top Risers */}
        <section aria-labelledby="risers-heading">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-base text-red-600" aria-hidden="true">
              ▲
            </span>
            <h2
              id="risers-heading"
              className="text-xl font-bold text-zinc-900"
            >
              আজ দাম বেড়েছে
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {risers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Section B: Today's Top Fallers */}
        <section aria-labelledby="fallers-heading">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-base text-emerald-600" aria-hidden="true">
              ▼
            </span>
            <h2
              id="fallers-heading"
              className="text-xl font-bold text-zinc-900"
            >
              আজ দাম কমেছে
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {fallers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Section C: All Products (sortable, client-side) */}
        <AllProductsSection products={products} />
      </div>
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl space-y-10 px-4 py-8">
            <ProductGridSkeleton count={6} />
            <ProductGridSkeleton count={6} />
          </div>
        }
      >
        <HomeProductSections />
      </Suspense>
    </>
  );
}
