import { Flash } from "@/components/flash";
import { ProfileForm } from "@/components/forms";
import { one } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Profile" };

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <>
      <p className="kicker">Profile</p>
      <h1>Your account.</h1>
      <Flash saved={one(query.saved)} ok="Profile saved." />
      <ProfileForm
        name={user.name}
        phone={user.phone}
        address={user.address}
        email={user.email}
        notifyOnFiling={user.notifyOnFiling}
      />
    </>
  );
}
