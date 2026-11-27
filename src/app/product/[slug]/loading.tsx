import { Skeleton } from "@heroui/react";

export default function ProductDetailLoading() {
  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <Skeleton className="h-4 w-48 rounded-md" />
      <div className="flex flex-col justify-between gap-6 rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:flex-row">
        <div className="flex items-start gap-4">
          <Skeleton className="h-16 w-16 shrink-0 rounded-2xl sm:h-20 sm:w-20" />
          <div className="space-y-2.5">
            <Skeleton className="h-7 w-44 rounded-lg" />
            <Skeleton className="h-4 w-64 rounded-md" />
            <div className="flex gap-2">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>
          </div>
        </div>
        <Skeleton className="h-24 w-44 rounded-2xl" />
      </div>

      <div className="space-y-5 rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs">
        <Skeleton className="h-6 w-36 rounded-lg" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Skeleton className="h-20 rounded-xl" />
          <Skeleton className="h-20 rounded-xl" />
          <Skeleton className="h-20 rounded-xl" />
        </div>
        <Skeleton className="h-6 w-44 rounded-lg" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    </section>
  );
}
