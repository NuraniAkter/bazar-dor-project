import { formatBanglaNumber, toBanglaDigits } from "@/lib/format";
import type { Product } from "@/types/bazardor";

interface QuickStatsProps {
  products: Product[];
}

export function QuickStats({ products }: QuickStatsProps) {
  const totalProducts = products.length;
  const avgPrice =
    totalProducts > 0
      ? Math.round(
          products.reduce((sum, p) => sum + p.today, 0) / totalProducts,
        )
      : 0;

  // Format update time in Bangla
  const now = new Date();
  let updateTime: string;
  try {
    updateTime = new Intl.DateTimeFormat("bn-BD", {
      timeZone: "Asia/Dhaka",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(now);
  } catch {
    const hours = now.getHours();
    const mins = now.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    const h12 = hours % 12 || 12;
    updateTime = `${toBanglaDigits(h12)}:${toBanglaDigits(mins)} ${ampm}`;
  }

  const stats = [
    {
      label: "মোট পণ্য",
      value: `${formatBanglaNumber(totalProducts)}টি`,
      icon: "📦",
      color: "border-emerald-200/80 bg-emerald-50/60",
    },
    {
      label: "গড় দাম",
      value: `${formatBanglaNumber(avgPrice)} টাকা`,
      icon: "💰",
      color: "border-amber-200/80 bg-amber-50/60",
    },
    {
      label: "আপডেট সময়",
      value: updateTime,
      icon: "🕐",
      color: "border-blue-200/80 bg-blue-50/60",
    },
  ];

  return (
    <div className="mx-auto -mt-8 max-w-6xl px-4 sm:-mt-10">
      <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`flex items-center gap-3 rounded-2xl border ${stat.color} bg-white p-4 shadow-sm sm:p-5`}
          >
            <span className="text-2xl" aria-hidden="true">
              {stat.icon}
            </span>
            <div>
              <p className="text-xs font-medium text-zinc-500">{stat.label}</p>
              <p className="text-base font-bold text-zinc-900 sm:text-lg">
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
