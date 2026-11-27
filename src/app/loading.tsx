import { Skeleton } from "@heroui/react";
import { ProductGridSkeleton } from "@/components/ProductGridSkeleton";

export default function HomeLoading() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-6">
      {/* Hero skeleton */}
      <div className="flex flex-col-reverse items-center justify-between gap-6 rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-10 md:flex-row">
        <div className="w-full max-w-xl space-y-4">
          <Skeleton className="h-6 w-36 rounded-full" />
          <Skeleton className="h-10 w-5/6 rounded-xl" />
          <Skeleton className="h-4 w-full rounded-md" />
          <Skeleton className="h-4 w-4/5 rounded-md" />
          <Skeleton className="h-10 w-36 rounded-xl" />
        </div>
        <Skeleton className="h-48 w-56 shrink-0 rounded-2xl" />
      </div>

      {/* Sections skeleton */}
      <div className="space-y-4">
        <Skeleton className="h-7 w-48 rounded-lg" />
        <ProductGridSkeleton count={6} />
      </div>

      <div className="space-y-4">
        <Skeleton className="h-7 w-48 rounded-lg" />
        <ProductGridSkeleton count={6} />
      </div>
    </div>
  );
}
