"use client";

import {
  Button,
  Card,
  FieldError,
  Form,
  Input,
  Label,
  Separator,
  Spinner,
  TextField,
} from "@heroui/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { signIn } from "@/lib/auth-client";

export function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reason = searchParams.get("reason");
  const rawCallback = searchParams.get("callbackUrl");
  const callbackUrl =
    rawCallback && rawCallback.startsWith("/") && !rawCallback.startsWith("//")
      ? rawCallback
      : "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const notifiedAuthRef = useRef(false);

  useEffect(() => {
    if (reason === "auth" && !notifiedAuthRef.current) {
      notifiedAuthRef.current = true;
      toast.error("বিস্তারিত দেখতে অনুগ্রহ করে সাইন ইন করুন।");
    }
  }, [reason]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      const msg = "অনুগ্রহ করে ইমেইল এবং পাসওয়ার্ড দিন।";
      setFormError(msg);
      toast.error(msg);
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await signIn.email({
        email: trimmedEmail,
        password,
      });

      if (error) {
        const msg = error.message || "ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।";
        setFormError(msg);
        toast.error(msg);
        return;
      }

      toast.success("সফলভাবে সাইন ইন হয়েছে!");
      router.push(callbackUrl);
      router.refresh();
    } catch {
      const msg = "সাইন ইন করার সময় একটি ত্রুটি হয়েছে।";
      setFormError(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setFormError("");
    setIsGoogleLoading(true);
    try {
      const { error } = await signIn.social({
        provider: "google",
        callbackURL: callbackUrl,
      });
      if (error) {
        toast.error(error.message || "Google দিয়ে সাইন ইন করা যায়নি।");
        setIsGoogleLoading(false);
      }
    } catch {
      toast.error("Google দিয়ে সাইন ইন করার সময় ত্রুটি হয়েছে।");
      setIsGoogleLoading(false);
    }
  };

  return (
    <Card className="w-full rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-8">
      <Form onSubmit={handleSubmit} className="space-y-4">
        <Card.Content className="space-y-4 p-0">
          <TextField
            isRequired
            name="email"
            type="email"
            value={email}
            onChange={setEmail}
            fullWidth
          >
            <Label className="text-sm font-medium text-zinc-700">ইমেইল</Label>
            <Input
              placeholder="you@example.com"
              autoComplete="email"
              variant="secondary"
              className="rounded-xl border border-zinc-200 bg-zinc-50/70"
            />
            <FieldError />
          </TextField>

          <TextField
            isRequired
            name="password"
            type="password"
            value={password}
            onChange={setPassword}
            fullWidth
          >
            <Label className="text-sm font-medium text-zinc-700">পাসওয়ার্ড</Label>
            <Input
              placeholder="কমপক্ষে ৮ অক্ষর"
              autoComplete="current-password"
              variant="secondary"
              className="rounded-xl border border-zinc-200 bg-zinc-50/70"
            />
            <FieldError />
          </TextField>

          {formError ? (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600"
            >
              {formError}
            </p>
          ) : null}

          <Button
            type="submit"
            fullWidth
            isPending={isLoading}
            isDisabled={isGoogleLoading}
            className="rounded-xl bg-[#008236] py-2.5 text-sm font-semibold text-white hover:bg-[#006c2c]"
          >
            {({ isPending }) => (
              <>
                {isPending ? <Spinner color="current" size="sm" /> : null}
                <span>{isPending ? "সাইন ইন হচ্ছে..." : "সাইন ইন"}</span>
              </>
            )}
          </Button>
        </Card.Content>
      </Form>

      <div className="my-5 flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-xs text-zinc-400">অথবা</span>
        <Separator className="flex-1" />
      </div>

      <Button
        type="button"
        variant="outline"
        fullWidth
        isPending={isGoogleLoading}
        isDisabled={isLoading}
        onPress={handleGoogleSignIn}
        className="rounded-xl border border-zinc-200 bg-white py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-50"
      >
        {({ isPending }) => (
          <>
            {isPending ? (
              <Spinner color="current" size="sm" />
            ) : (
              <FcGoogle className="h-5 w-5" />
            )}
            <span>Google দিয়ে চালিয়ে যান</span>
          </>
        )}
      </Button>

      <Card.Footer className="mt-5 justify-center p-0 text-sm text-zinc-600">
        <span>অ্যাকাউন্ট নেই? </span>
        <Link
          href="/signup"
          className="ml-1 font-semibold text-[#008236] hover:underline"
        >
          সাইন আপ করুন
        </Link>
      </Card.Footer>
    </Card>
  );
}
