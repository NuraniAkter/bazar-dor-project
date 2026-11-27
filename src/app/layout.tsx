import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Bengali } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PriceTicker } from "@/components/PriceTicker";
import { ToastProvider } from "@/components/ToastProvider";
import { getCategories, getProducts } from "@/lib/bazardor";
import { getBanglaTodayDate } from "@/lib/format";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "বাজার দর — নিত্যপ্রয়োজনীয় পণ্যের প্রতিদিনের বাজার দর",
  description:
    "ঢাকা সহ দেশের প্রধান বাজারগুলোর চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার প্রতিদিনের খুচরা মূল্য এক নজরে।",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts(),
  ]);
  const banglaDate = getBanglaTodayDate();

  return (
    <html
      lang="bn"
      data-scroll-behavior="smooth"
      className={`${notoSansBengali.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* suppressHydrationWarning: browser extensions (e.g. shortcut listeners) add attributes like cz-shortcut-listen to <body> before React hydrates. */}
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#f6f8f6] font-[family-name:var(--font-noto-bengali),var(--font-geist-sans),sans-serif] text-zinc-900"
      >
        <ToastProvider />
        <Navbar categories={categories} banglaDate={banglaDate} />
        <PriceTicker products={products} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
