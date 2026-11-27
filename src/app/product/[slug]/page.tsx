import { Card, Table } from "@heroui/react";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getProductBySlug } from "@/lib/bazardor";
import {
  formatBanglaNumber,
  formatBanglaPrice,
  formatChangeLabel,
  getChangeBadgeClasses,
  getUnitBn,
  toBanglaDigits,
} from "@/lib/format";

export default async function ProductDetailPage({
  params,
}: PageProps<"/product/[slug]">) {
  const { slug } = await params;

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect(`/signin?reason=auth&callbackUrl=${encodeURIComponent(`/product/${slug}`)}`);
  }

  const product = await getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const markets = product.markets ?? [];
  const minPrice =
    markets.length > 0
      ? Math.min(...markets.map((m) => m.min))
      : product.today;
  const maxPrice =
    markets.length > 0
      ? Math.max(...markets.map((m) => m.max))
      : product.today;
  const avgPrice =
    markets.length > 0
      ? Math.round(
          markets.reduce((sum, m) => sum + (m.min + m.max) / 2, 0) /
            markets.length,
        )
      : product.today;

  const pctText = toBanglaDigits(Math.abs(product.change.pct).toFixed(1));
  // Header price badge: ▲ red / ▼ green (per design), flat stays neutral
  const priceBadgeClasses =
    product.change.dir === "up"
      ? "bg-red-50 text-red-600 border border-red-200/80"
      : product.change.dir === "down"
        ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80"
        : getChangeBadgeClasses(product.change.dir);
  const summarySubtitle =
    product.change.dir === "up"
      ? `গতকালের তুলনায় আজ দাম ${pctText}% বেড়েছে (${formatBanglaNumber(markets.length)}টি বাজারের তথ্য)`
      : product.change.dir === "down"
        ? `গতকালের তুলনায় আজ দাম ${pctText}% কমেছে (${formatBanglaNumber(markets.length)}টি বাজারের তথ্য)`
        : `গতকালের তুলনায় দাম অপরিবর্তিত রয়েছে (${formatBanglaNumber(markets.length)}টি বাজারের তথ্য)`;

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 sm:text-sm">
        <Link
          href={`/category/${product.category}`}
          className="font-medium text-zinc-600 transition-colors hover:text-[#008236]"
        >
          {product.categoryNameBn}
        </Link>
        <span>/</span>
        <span className="font-semibold text-zinc-900">{product.nameBn}</span>
      </div>

      {/* Top — Summary Card */}
      <Card className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <span
              className="text-4xl leading-none sm:text-5xl"
              aria-hidden="true"
            >
              {product.image}
            </span>
            <div className="space-y-1.5">
              <h1 className="text-2xl font-bold text-zinc-900 sm:text-3xl">
                {product.nameBn}
              </h1>
              <p className="text-xs text-zinc-500 sm:text-sm">
                {getUnitBn(product.unit)}
              </p>
              <p className="text-xs text-zinc-600 sm:text-sm">{summarySubtitle}</p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-1.5 rounded-2xl border border-zinc-200/80 bg-zinc-50/80 px-5 py-4 sm:items-end">
            <span className="text-xs font-medium text-zinc-500">আজকের দাম</span>
            <span className="text-2xl font-bold text-zinc-900 sm:text-3xl">
              {formatBanglaPrice(product.today)}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-500">
                {getUnitBn(product.unit)}
              </span>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${priceBadgeClasses}`}
              >
                {formatChangeLabel(product.change.dir, product.change.pct)}
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Price Summary + Market-wise Prices */}
      <Card className="space-y-6 rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs sm:p-7">
        {/* Price Summary */}
        <div className="space-y-3">
          <h2 className="text-base font-bold text-zinc-900 sm:text-lg">
            দামের সারসংক্ষেপ
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/50 p-4">
              <p className="text-xs font-medium text-zinc-600">সর্বনিম্ন দাম</p>
              <p className="mt-1 text-xl font-bold text-emerald-700">
                {formatBanglaPrice(minPrice)}
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-500">
                {getUnitBn(product.unit)}
              </p>
            </div>

            <div className="rounded-xl border border-red-200/70 bg-red-50/50 p-4">
              <p className="text-xs font-medium text-zinc-600">সর্বোচ্চ দাম</p>
              <p className="mt-1 text-xl font-bold text-red-600">
                {formatBanglaPrice(maxPrice)}
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-500">
                {getUnitBn(product.unit)}
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
              <p className="text-xs font-medium text-zinc-600">গড় দাম</p>
              <p className="mt-1 text-xl font-bold text-emerald-700">
                {formatBanglaPrice(avgPrice)}
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-500">
                {getUnitBn(product.unit)}
              </p>
            </div>
          </div>
        </div>

        {/* Market-wise Today's Price Table */}
        <div className="space-y-3">
          <h2 className="text-base font-bold text-zinc-900 sm:text-lg">
            বাজারভিত্তিক আজকের দাম
          </h2>

          {/* Figma-style: light gray card, muted gray text, striped rows,
              no vertical rules between columns */}
          <Table
            variant="secondary"
            className="overflow-hidden rounded-xl border border-zinc-200/70 bg-zinc-100 [&_.table__column]:bg-zinc-200/60 [&_.table__column]:text-zinc-500"
          >
            <Table.ScrollContainer>
              <Table.Content
                aria-label="বাজারভিত্তিক আজকের দাম"
                className="min-w-135"
              >
                <Table.Header>
                  <Table.Column isRowHeader className="after:hidden font-semibold">
                    বাজার
                  </Table.Column>
                  <Table.Column className="after:hidden font-semibold">
                    বিভাগ
                  </Table.Column>
                  <Table.Column className="after:hidden font-semibold">
                    সর্বনিম্ন
                  </Table.Column>
                  <Table.Column className="after:hidden font-semibold">
                    সর্বোচ্চ
                  </Table.Column>
                  <Table.Column className="after:hidden font-semibold">
                    গড় দাম
                  </Table.Column>
                </Table.Header>
                <Table.Body>
                  {markets.map((m, idx) => {
                    const marketAvg = Math.round((m.min + m.max) / 2);
                    return (
                      <Table.Row
                        key={`${m.division}-${m.market}-${idx}`}
                        className="even:bg-transparent odd:bg-white"
                      >
                        <Table.Cell className="font-medium text-zinc-700">
                          {m.market}
                        </Table.Cell>
                        <Table.Cell className="text-zinc-500">
                          {m.division}
                        </Table.Cell>
                        <Table.Cell className="text-zinc-600">
                          {formatBanglaPrice(m.min)}
                        </Table.Cell>
                        <Table.Cell className="text-zinc-600">
                          {formatBanglaPrice(m.max)}
                        </Table.Cell>
                        <Table.Cell className="font-medium text-zinc-700">
                          {formatBanglaPrice(marketAvg)}
                        </Table.Cell>
                      </Table.Row>
                    );
                  })}
                </Table.Body>
              </Table.Content>
            </Table.ScrollContainer>
          </Table>
        </div>
      </Card>
    </section>
  );
}
