"use client";

import Link from "next/link";
import Marquee from "react-fast-marquee";
import {
  formatBanglaNumber,
  formatChangeLabel,
  getShortUnitBn,
} from "@/lib/format";
import type { Product } from "@/types/bazardor";

interface PriceTickerProps {
  products: Product[];
}

export function PriceTicker({ products }: PriceTickerProps) {
  if (!products.length) return null;

  return (
    <div className="border-b border-zinc-200/80 bg-white py-2">
      <Marquee pauseOnHover speed={70} gradient={false}>
        <div className="flex items-center">
          {products.map((product) => {
            const changeColor =
              product.change.dir === "up"
                ? "text-emerald-700"
                : product.change.dir === "down"
                  ? "text-red-600"
                  : "text-zinc-500";

            return (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="mx-4 inline-flex items-center gap-1.5 text-xs text-zinc-700 hover:text-[#008236] transition-colors sm:text-sm"
              >
                <span>{product.image}</span>
                <span className="font-medium text-zinc-900">{product.nameBn}</span>
                <span className="text-zinc-600">
                  {formatBanglaNumber(product.today)} টাকা/{getShortUnitBn(product.unit)}
                </span>
                <span className={`font-semibold ${changeColor}`}>
                  {formatChangeLabel(product.change.dir, product.change.pct)}
                </span>
                <span className="ml-4 text-zinc-300" aria-hidden="true">
                  |
                </span>
              </Link>
            );
          })}
        </div>
      </Marquee>
    </div>
  );
}
