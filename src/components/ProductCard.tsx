import { Card } from "@heroui/react";
import Link from "next/link";
import {
  formatBanglaPrice,
  formatChangeLabel,
  getChangeBadgeClasses,
  getUnitBn,
} from "@/lib/format";
import type { Product } from "@/types/bazardor";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const isUp = product.change.dir === "up";
  const iconBg = isUp ? "bg-red-50 group-hover:bg-red-100/80" : "bg-emerald-50 group-hover:bg-emerald-100/80";

  return (
    <Link href={`/product/${product.slug}`} className="group block h-full">
      <Card className="h-full justify-between gap-4 rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-xs transition-all duration-200 group-hover:-translate-y-1 group-hover:border-[#008236]/30 group-hover:shadow-lg">
        <div className="flex items-start gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl transition-colors ${iconBg}`}
            aria-hidden="true"
          >
            {product.image}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-semibold text-zinc-900 group-hover:text-[#008236]">
              {product.nameBn}
            </h3>
            <p className="mt-0.5 text-xs text-zinc-500">{getUnitBn(product.unit)}</p>
          </div>
        </div>

        <div className="flex items-end justify-between gap-2 border-t border-zinc-100 pt-3">
          <div>
            <p className="text-[11px] font-medium text-zinc-500">আজকের দাম</p>
            <p className="text-base font-bold text-zinc-900 sm:text-lg">
              {formatBanglaPrice(product.today)}
            </p>
          </div>
          <span
            className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${getChangeBadgeClasses(product.change.dir)}`}
          >
            {formatChangeLabel(product.change.dir, product.change.pct)}
          </span>
        </div>
      </Card>
    </Link>
  );
}
