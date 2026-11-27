import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200/80 bg-white p-8 shadow-xs sm:p-10">
        <div
          className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-3xl"
          aria-hidden="true"
        >
          🛒
        </div>
        <p className="text-sm font-semibold uppercase tracking-wider text-[#008236]">
          ৪০৪ — পাওয়া যায়নি
        </p>
        <h1 className="mt-2 text-2xl font-bold text-zinc-900">
          দুঃখিত! পৃষ্ঠাটি পাওয়া যায়নি
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          আপনি যে পণ্য, বিভাগ বা পৃষ্ঠাটি খুঁজছেন তা সরানো হয়েছে বা এর ঠিকানাটি সঠিক নয়।
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#008236] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#006c2c]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>হোম পেজে ফিরে যান</span>
        </Link>
      </div>
    </section>
  );
}
