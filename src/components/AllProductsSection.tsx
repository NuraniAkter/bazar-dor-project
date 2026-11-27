"use client";

import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { SortSelect, sortProducts } from "@/components/SortSelect";
import type { SortOrder } from "@/components/SortSelect";
import { formatBanglaNumber } from "@/lib/format";
import type { Product } from "@/types/bazardor";

interface AllProductsSectionProps {
  products: Product[];
}

export function AllProductsSection({ products }: AllProductsSectionProps) {
  const [sortOrder, setSortOrder] = useState<SortOrder>("default");
  const sortedProducts = sortProducts(products, sortOrder);

  return (
    <section
      id="সব-পণ্য"
      aria-labelledby="all-products-heading"
      className="scroll-mt-32"
    >
      <h2
        id="all-products-heading"
        className="mb-3 text-xl font-bold text-zinc-900"
      >
        সব পণ্য
      </h2>

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-zinc-500" aria-live="polite">
            মোট {formatBanglaNumber(sortedProducts.length)}টি পণ্য দেখানো
            হচ্ছে
          </p>

          <div className="flex items-center gap-2">
            <label
              htmlFor="sort-products"
              className="text-sm text-zinc-500"
            >
              সাজান
            </label>
            <SortSelect value={sortOrder} onChange={setSortOrder} />
          </div>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-zinc-200/80 bg-white p-8 text-center text-sm text-zinc-500">
            এই মুহূর্তে পণ্যের তথ্য লোড করা যায়নি। অনুগ্রহ করে পরে আবার চেষ্টা করুন।
          </div>
        )}
      </div>
    </section>
  );
}
