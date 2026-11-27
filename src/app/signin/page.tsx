import { Skeleton } from "@heroui/react";
import Link from "next/link";
import { Suspense } from "react";
import { SignInForm } from "@/components/SignInForm";

export default function SignInPage() {
  return (
    <section className="mx-auto flex w-full max-w-md flex-col gap-6 px-4 py-10 sm:py-12">
      <header className="text-center">
        <h1 className="text-2xl font-bold text-zinc-900">সাইন ইন</h1>
        <p className="mt-1 text-sm text-zinc-500">
          বিস্তারিত দাম, বাজার তুলনা ও প্রোফাইল দেখতে অ্যাকাউন্টে ঢুকুন।
        </p>
      </header>

      <Suspense
        fallback={<Skeleton className="h-[440px] w-full rounded-2xl" />}
      >
        <SignInForm />
      </Suspense>

      <p className="text-center text-sm">
        <Link
          href="/"
          className="font-medium text-zinc-600 transition-colors hover:text-[#008236] hover:underline"
        >
          ← হোম পেজে ফিরে যান
        </Link>
      </p>
    </section>
  );
}
