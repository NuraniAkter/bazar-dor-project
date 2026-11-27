"use client";

import { Avatar, Button, Card, Separator } from "@heroui/react";
import { LogOut, Pencil } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { signOut, useSession } from "@/lib/auth-client";

interface ProfileViewProps {
  initialUser: {
    name: string;
    email: string;
    image?: string | null;
  };
}

export function ProfileView({ initialUser }: ProfileViewProps) {
  const router = useRouter();
  const { data: session } = useSession();

  const user = session?.user ?? initialUser;
  const userInitial = user.name?.trim().charAt(0).toUpperCase() || "U";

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

  return (
    <div className="mx-auto w-full max-w-xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">আমার প্রোফাইল</h1>
        <p className="mt-1 text-sm text-zinc-500">
          আপনার অ্যাকাউন্টের তথ্য দেখুন এবং প্রয়োজনে হালনাগাদ করুন
        </p>
      </div>

      <Card className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <Avatar size="lg" className="h-14 w-14">
              {user.image ? (
                <Avatar.Image alt={user.name || "ব্যবহারকারী"} src={user.image} />
              ) : null}
              <Avatar.Fallback className="bg-[#008236] text-lg font-bold text-white">
                {userInitial}
              </Avatar.Fallback>
            </Avatar>
            <div>
              <h2 className="text-lg font-bold text-zinc-900">
                {user.name || "ব্যবহারকারী"}
              </h2>
              <p className="text-sm text-zinc-500">{user.email}</p>
            </div>
          </div>

          <Button
            variant="danger-soft"
            size="sm"
            onPress={handleSignOut}
            className="rounded-xl"
          >
            <LogOut className="h-4 w-4" />
            <span>সাইন আউট</span>
          </Button>
        </div>

        <Separator className="my-5" />

        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-zinc-800">প্রোফাইল তথ্য</p>
            <p className="text-xs text-zinc-500">
              আপনার প্রদর্শিত নাম পরিবর্তন করতে নিচের বাটনে ক্লিক করুন
            </p>
          </div>

          <Link
            href="/profile/update"
            className="inline-flex items-center gap-2 rounded-xl bg-[#008236] px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#006c2c]"
          >
            <Pencil className="h-4 w-4" />
            <span>তথ্য আপডেট করুন</span>
          </Link>
        </div>
      </Card>
    </div>
  );
}
