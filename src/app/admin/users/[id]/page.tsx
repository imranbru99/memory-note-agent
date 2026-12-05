import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Account" };

export default async function UserDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const user = await prisma.user.findUnique({ where: { id }, include: { role: true, _count: { select: { notes: true } } } });
  if (!user) notFound();
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <>
      <p className="kicker">Account</p>
      <h1>{user.name}</h1>
      <p className="muted">
        {user.email} · {user._count.notes} lines
      </p>
      <Flash saved={one(query.saved)} error={one(query.error)} ok="Account saved." />
      <UserForm
        id={user.id}
        name={user.name}
        email={user.email}
        phone={user.phone}
        address={user.address}
        roleId={user.roleId}
        active={user.active}
        notifyOnFiling={user.notifyOnFiling}
        roles={roles}
        lockRole={actor.role !== "ADMIN"}
      />
      {actor.role === "ADMIN" ? (
        <form action={deleteUser} className="form-grid">
          <input type="hidden" name="id" value={user.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Delete this account and its lines
          </label>
          <button className="btn btn-danger" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="muted">Staff cannot delete users.</p>
      )}
    </>
  );
}
