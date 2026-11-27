import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryProductsView } from "@/components/CategoryProductsView";
import { ProductGridSkeleton } from "@/components/ProductGridSkeleton";
import { getCategoryBySlug, getProductsByCategory } from "@/lib/bazardor";
import { formatBanglaNumber } from "@/lib/format";

async function CategoryContent({ slug }: { slug: string }) {
  const [category, products] = await Promise.all([
    getCategoryBySlug(slug),
    getProductsByCategory(slug),
  ]);

  if (!category || products.length === 0) {
    notFound();
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6">
      {/* Category Header Card */}
      <header className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="text-4xl" aria-hidden="true">
            {category.icon}
          </span>
          <div>
            <h1 className="text-2xl font-bold text-zinc-900">
              {category.nameBn}
            </h1>
            <p className="text-sm text-zinc-500">
              {formatBanglaNumber(products.length)}টি পণ্যের আজকের দাম ও
              পরিবর্তন
            </p>
          </div>
        </div>
      </header>

      <CategoryProductsView products={products} />
    </section>
  );
}

export default async function CategoryPage({
  params,
}: PageProps<"/category/[slug]">) {
  const { slug } = await params;

  return (
    <Suspense
      fallback={
        <section className="mx-auto w-full max-w-6xl px-4 py-6">
          <ProductGridSkeleton count={6} />
        </section>
      }
    >
      <CategoryContent slug={slug} />
    </Suspense>
  );
}
