import { getBanglaTodayDate } from "@/lib/format";

export function HeroBanner() {
  const banglaDate = getBanglaTodayDate();

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-6">
      <div className="rounded-3xl border border-zinc-200/80 bg-white shadow-xs">
        <div className="flex w-full flex-col items-start gap-6 px-6 py-10 sm:px-8 lg:flex-row lg:justify-between">
          <div className="max-w-xl">
            {banglaDate ? (
              <p className="mb-2 inline-flex rounded-full bg-[#008236]/10 px-3 py-1 text-sm font-medium text-[#008236]">
                {banglaDate}
              </p>
            ) : null}

            <h1 className="text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
              আজকের বাজারের দাম এক নজরে
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-zinc-500 sm:text-base">
              চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম — বাজারভিত্তিক
              বিস্তারিত, গড়, সর্বনিম্ন-সর্বাধিক এবং দামের পরিবর্তন এক জায়গায়।
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href="#সব-পণ্য"
                className="inline-flex items-center rounded-xl bg-[#008236] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#006c2c] sm:px-6 sm:py-3"
              >
                সব পণ্য দেখুন
              </a>
            </div>
          </div>

          <img
            src="/bazar-hero.png"
            alt="তাজা বাজারের ঝুড়ি"
            className="h-auto w-full max-w-xs shrink-0 sm:max-w-sm"
          />
        </div>
      </div>
    </section>
  );
}
