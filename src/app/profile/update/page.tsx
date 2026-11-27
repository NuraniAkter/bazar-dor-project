import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { UpdateProfileForm } from "@/components/UpdateProfileForm";
import { auth } from "@/lib/auth";

export default async function UpdateProfilePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/signin?reason=auth&callbackUrl=/profile/update");
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <UpdateProfileForm initialName={session.user.name || ""} />
    </section>
  );
}
