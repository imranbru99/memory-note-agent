import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Roles" };

export default async function RolesPage() {
  await requireDesk();
  const roles = await prisma.role.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { users: true, permissions: true } } },
  });
  return (
    <>
      <p className="kicker">Roles</p>
      <h1>ADMIN, STAFF, and USER.</h1>
      <p className="lede">Staff cannot edit these roles. The server action refuses a staff session.</p>
      <div className="stack">
        {roles.map((role) => (
          <article className="card" key={role.id}>
            <h2>
              <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
            </h2>
            <p>{role.description}</p>
            <p className="muted">
              {role._count.users} people · {role._count.permissions} permissions
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
