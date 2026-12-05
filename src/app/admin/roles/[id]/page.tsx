import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { saveRole } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Role" };

export default async function RolePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requireDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const selected = new Set(role.permissions.map((row) => row.permissionId));

  return (
    <>
      <p className="kicker">Role</p>
      <h1>{role.name}</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} ok="Role saved." />
      {actor.role === "ADMIN" ? (
        <form action={saveRole} className="form-grid">
          <input type="hidden" name="id" value={role.id} />
          <label className="field">
            Description
            <textarea name="description" defaultValue={role.description} />
          </label>
          <fieldset className="stack">
            <legend>Permissions</legend>
            {permissions.map((permission) => (
              <label className="check" key={permission.id}>
                <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={selected.has(permission.id)} />
                <span>
                  {permission.name}
                  <span className="muted"> — {permission.description}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <button className="btn btn-solid" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <div className="stack">
          <p>{role.description}</p>
          <p className="muted">Staff cannot edit roles.</p>
          <ul>
            {permissions
              .filter((permission) => selected.has(permission.id))
              .map((permission) => (
                <li key={permission.id}>{permission.name}</li>
              ))}
          </ul>
        </div>
      )}
    </>
  );
}
