"use client";

import { Avatar, Button, Dropdown, Label, Separator, Skeleton } from "@heroui/react";
import { LogOut, Settings, User } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { signOut, useSession } from "@/lib/auth-client";
import type { Category } from "@/types/bazardor";

interface NavbarProps {
  categories: Category[];
  banglaDate: string;
}

export function Navbar({ categories, banglaDate }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success("সফলভাবে সাইন আউট হয়েছে।");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("সাইন আউট করতে সমস্যা হয়েছে।");
    }
  };

  const user = session?.user;
  const userInitial = user?.name?.trim().charAt(0).toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4">
        {/* Top bar: Logo + Date & Auth */}
        <div className="flex items-center justify-between gap-3 py-3">
          <Link href="/" className="flex items-center gap-3 group">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#008236] text-xl text-white shadow-xs transition-transform group-hover:scale-105"
              aria-hidden="true"
            >
              🛒
            </span>
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-tight text-zinc-900 sm:text-xl">
                বাজার দর
              </span>
              {banglaDate ? (
                <span className="text-[11px] text-zinc-500 sm:text-xs">
                  {banglaDate}
                </span>
              ) : null}
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            {isPending ? (
              <Skeleton className="h-9 w-32 rounded-xl" />
            ) : user ? (
              <Dropdown>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-zinc-100"
                  aria-label="ব্যবহারকারী মেনু"
                >
                  <Avatar size="sm" className="h-9 w-9">
                    {user.image ? (
                      <Avatar.Image alt={user.name || "ব্যবহারকারী"} src={user.image} />
                    ) : null}
                    <Avatar.Fallback className="bg-[#008236] text-xs font-semibold text-white">
                      {userInitial}
                    </Avatar.Fallback>
                  </Avatar>
                  <span className="hidden max-w-32.5 truncate text-sm font-medium text-zinc-900 sm:inline">
                    {user.name || user.email}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[10px] leading-none text-zinc-700"
                  >
                    ▾
                  </span>
                </Button>
                <Dropdown.Popover className="min-w-52.5">
                  <div className="px-3 py-2 border-b border-zinc-100">
                    <p className="truncate text-sm font-semibold text-zinc-900">
                      {user.name || "ব্যবহারকারী"}
                    </p>
                    <p className="truncate text-xs text-zinc-500">{user.email}</p>
                  </div>
                  <Dropdown.Menu
                    onAction={(key) => {
                      if (key === "profile") router.push("/profile");
                      if (key === "update") router.push("/profile/update");
                      if (key === "signout") void handleSignOut();
                    }}
                  >
                    <Dropdown.Item id="profile" textValue="আমার প্রোফাইল">
                      <User className="h-4 w-4 shrink-0 text-zinc-500" />
                      <Label>আমার প্রোফাইল</Label>
                    </Dropdown.Item>
                    <Dropdown.Item id="update" textValue="তথ্য আপডেট">
                      <Settings className="h-4 w-4 shrink-0 text-zinc-500" />
                      <Label>তথ্য আপডেট</Label>
                    </Dropdown.Item>
                    <Separator />
                    <Dropdown.Item id="signout" textValue="সাইন আউট" variant="danger">
                      <LogOut className="h-4 w-4 shrink-0 text-red-600" />
                      <Label>সাইন আউট</Label>
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown>
            ) : (
              <>
                <Link
                  href="/signin"
                  className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 sm:px-4 sm:py-2 sm:text-sm"
                >
                  সাইন ইন
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center rounded-xl bg-[#008236] px-3 py-1.5 text-xs font-medium text-white shadow-xs transition-colors hover:bg-[#006c2c] sm:px-4 sm:py-2 sm:text-sm"
                >
                  সাইন আপ
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Second row: Category navigation links */}
        <nav
          aria-label="পণ্যের ধরন"
          className="flex items-center gap-1.5 overflow-x-auto border-t border-zinc-100 py-2.5 no-scrollbar"
        >
          {categories.map((cat) => {
            const href = `/category/${cat.slug}`;
            const isActive = pathname === href;
            return (
              <Link
                key={cat.id}
                href={href}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                  isActive
                    ? "bg-[#008236] text-white shadow-xs"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.nameBn}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
