"use client";

import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { SortSelect, sortProducts } from "@/components/SortSelect";
import type { SortOrder } from "@/components/SortSelect";
import { formatBanglaNumber } from "@/lib/format";
import type { Product } from "@/types/bazardor";

interface CategoryProductsViewProps {
  products: Product[];
}

export function CategoryProductsView({ products }: CategoryProductsViewProps) {
  const [sortOrder, setSortOrder] = useState<SortOrder>("default");
  const sortedProducts = sortProducts(products, sortOrder);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2.5">
        {/* Sort control card */}
        <div className="rounded-2xl border border-zinc-200/80 bg-white px-4 py-3 shadow-xs">
          <div className="flex items-center justify-end gap-2.5">
            <span className="text-xs font-medium text-zinc-600 sm:text-sm">
              সাজান
            </span>
            <SortSelect value={sortOrder} onChange={setSortOrder} />
          </div>
        </div>

        {/* Result count */}
        <p className="text-xs text-zinc-500" aria-live="polite">
          মোট {formatBanglaNumber(sortedProducts.length)}টি পণ্য দেখানো হচ্ছে
        </p>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
