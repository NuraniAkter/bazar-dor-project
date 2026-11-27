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
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { signIn, signOut, signUp } from "@/lib/auth-client";

export function SignUpForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !password) {
      const msg = "অনুগ্রহ করে নাম, ইমেইল এবং পাসওয়ার্ড পূরণ করুন।";
      setFormError(msg);
      toast.error(msg);
      return;
    }

    if (password.length < 8) {
      const msg = "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।";
      setFormError(msg);
      toast.error(msg);
      return;
    }

    if (password !== confirmPassword) {
      const msg = "পাসওয়ার্ড দুটি মিলছে না।";
      setFormError(msg);
      toast.error(msg);
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await signUp.email({
        name: trimmedName,
        email: trimmedEmail,
        password,
      });

      if (error) {
        const msg = error.message || "রেজিস্ট্রেশন সম্পন্ন করা যায়নি।";
        setFormError(msg);
        toast.error(msg);
        return;
      }

      // Sign out the auto-created session so the user proceeds to login explicitly
      await signOut().catch(() => {});
      toast.success("অ্যাকাউন্টসফলভাবে তৈরি হয়েছে! এখন সাইন ইন করুন।");
      router.push("/signin");
      router.refresh();
    } catch {
      const msg = "রেজিস্ট্রেশন করার সময় একটি ত্রুটি হয়েছে।";
      setFormError(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setFormError("");
    setIsGoogleLoading(true);
    try {
      const { error } = await signIn.social({
        provider: "google",
        callbackURL: "/",
      });
      if (error) {
        toast.error(error.message || "Google দিয়ে সাইন আপ করা যায়নি।");
        setIsGoogleLoading(false);
      }
    } catch {
      toast.error("Google দিয়ে সাইন আপ করার সময় ত্রুটি হয়েছে।");
      setIsGoogleLoading(false);
    }
  };

  return (
    <Card className="w-full rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-8">
      <Form onSubmit={handleSubmit} className="space-y-4">
        <Card.Content className="space-y-4 p-0">
          <TextField
            isRequired
            name="name"
            type="text"
            value={name}
            onChange={setName}
            fullWidth
          >
            <Label className="text-sm font-medium text-zinc-700">নাম</Label>
            <Input
              placeholder="যেমন: রহিম উদ্দিন"
              autoComplete="name"
              variant="secondary"
              className="rounded-xl border border-zinc-200 bg-zinc-50/70"
            />
            <FieldError />
          </TextField>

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
              autoComplete="new-password"
              variant="secondary"
              className="rounded-xl border border-zinc-200 bg-zinc-50/70"
            />
            <FieldError />
          </TextField>

          <TextField
            isRequired
            name="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            fullWidth
          >
            <Label className="text-sm font-medium text-zinc-700">
              পাসওয়ার্ড নিশ্চিত করুন
            </Label>
            <Input
              placeholder="আবার লিখুন"
              autoComplete="new-password"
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
                <span>
                  {isPending ? "অ্যাকাউন্ট তৈরি হচ্ছে..." : "অ্যাকাউন্ট তৈরি করুন"}
                </span>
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
        onPress={handleGoogleSignUp}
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
        <span>অ্যাকাউন্ট আছে? </span>
        <Link
          href="/signin"
          className="ml-1 font-semibold text-[#008236] hover:underline"
        >
          সাইন ইন করুন
        </Link>
      </Card.Footer>
    </Card>
  );
}
