import type { ChangeDir, ProductUnit } from "@/types/bazardor";

const BANGLA_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBanglaDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)] ?? d);
}

export function formatBanglaNumber(value: number): string {
  const formatted = new Intl.NumberFormat("en-IN").format(Math.round(value));
  return toBanglaDigits(formatted);
}

export function formatBanglaPrice(value: number): string {
  return `${formatBanglaNumber(value)} টাকা`;
}

export function getUnitBn(unit: ProductUnit): string {
  switch (unit) {
    case "kg":
      return "প্রতি কেজি";
    case "litre":
      return "প্রতি লিটার";
    case "dozen":
      return "প্রতি ডজন";
    case "piece":
      return "প্রতি পিস";
    default:
      return "প্রতি কেজি";
  }
}

export function getShortUnitBn(unit: ProductUnit): string {
  switch (unit) {
    case "kg":
      return "কেজি";
    case "litre":
      return "লিটার";
    case "dozen":
      return "ডজন";
    case "piece":
      return "পিস";
    default:
      return "কেজি";
  }
}

export function formatChangeLabel(dir: ChangeDir, pct: number): string {
  const formattedPct = toBanglaDigits(Math.abs(pct).toFixed(1));
  if (dir === "up") return `▲ ${formattedPct}%`;
  if (dir === "down") return `▼ ${formattedPct}%`;
  return `—০.০%`;
}

export function getChangeBadgeClasses(dir: ChangeDir): string {
  if (dir === "up") {
    return "bg-emerald-50 text-emerald-700 border border-emerald-200/80";
  }
  if (dir === "down") {
    return "bg-red-50 text-red-600 border border-red-200/80";
  }
  return "bg-zinc-100 text-zinc-600 border border-zinc-200/80";
}

export function getBanglaTodayDate(): string {
  try {
    return new Intl.DateTimeFormat("bn-BD", {
      timeZone: "Asia/Dhaka",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date());
  } catch {
    return "";
  }
}
