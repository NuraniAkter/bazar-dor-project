import { Skeleton } from "@heroui/react";
import { ProductGridSkeleton } from "@/components/ProductGridSkeleton";

export default function CategoryLoading() {
  return (
    <section className="mx-auto max-w-6xl space-y-5 px-4 py-8">
      <div className="flex items-center gap-4 rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs">
        <Skeleton className="h-14 w-14 shrink-0 rounded-2xl" />
        <div className="space-y-2">
          <Skeleton className="h-6 w-32 rounded-lg" />
          <Skeleton className="h-4 w-52 rounded-md" />
        </div>
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-zinc-200/80 bg-white px-4 py-3 shadow-xs">
        <Skeleton className="h-4 w-36 rounded-md" />
        <Skeleton className="h-9 w-48 rounded-xl" />
      </div>

      <ProductGridSkeleton count={6} />
    </section>
  );
}
