import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New account" };

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  const member = roles.find((role) => role.name === "USER");
  return (
    <>
      <p className="kicker">New account</p>
      <h1>Add a person.</h1>
      <UserForm roles={roles} roleId={member?.id || ""} lockRole={actor.role !== "ADMIN"} />
    </>
  );
}
