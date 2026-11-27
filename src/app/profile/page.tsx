import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ProfileView } from "@/components/ProfileView";
import { auth } from "@/lib/auth";

export default async function ProfilePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/signin?reason=auth&callbackUrl=/profile");
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <ProfileView
        initialUser={{
          name: session.user.name,
          email: session.user.email,
          image: session.user.image,
        }}
      />
    </section>
  );
}
