"use client";

import {
  Button,
  Card,
  FieldError,
  Form,
  Input,
  Label,
  Spinner,
  TextField,
} from "@heroui/react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { updateUser } from "@/lib/auth-client";

interface UpdateProfileFormProps {
  initialName: string;
}

export function UpdateProfileForm({ initialName }: UpdateProfileFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    const trimmedName = name.trim();
    if (!trimmedName) {
      const msg = "অনুগ্রহ করে আপনার নাম লিখুন।";
      setFormError(msg);
      toast.error(msg);
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await updateUser({
        name: trimmedName,
      });

      if (error) {
        const msg = error.message || "তথ্য আপডেট করা যায়নি।";
        setFormError(msg);
        toast.error(msg);
        return;
      }

      toast.success("তথ্য সফলভাবে আপডেট হয়েছে!");
      router.push("/profile");
      router.refresh();
    } catch {
      const msg = "তথ্য আপডেট করার সময় একটি ত্রুটি হয়েছে।";
      setFormError(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-xl space-y-5">
      <Link
        href="/profile"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-[#008236]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>প্রোফাইলে ফিরে যান</span>
      </Link>

      <Card className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-8">
        <Card.Header className="mb-4">
          <Card.Title className="text-xl font-bold text-zinc-900 sm:text-2xl">
            তথ্য আপডেট করুন
          </Card.Title>
          <Card.Description className="mt-1 text-sm text-zinc-500">
            আপনার অ্যাকাউন্টের প্রদর্শিত নাম পরিবর্তন করুন
          </Card.Description>
        </Card.Header>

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
                placeholder="আপনার নাম লিখুন"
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
              className="rounded-xl bg-[#008236] py-2.5 text-sm font-semibold text-white hover:bg-[#006c2c]"
            >
              {({ isPending }) => (
                <>
                  {isPending ? <Spinner color="current" size="sm" /> : null}
                  <span>
                    {isPending ? "আপডেট হচ্ছে..." : "তথ্য আপডেট করুন"}
                  </span>
                </>
              )}
            </Button>
          </Card.Content>
        </Form>
      </Card>
    </div>
  );
}
