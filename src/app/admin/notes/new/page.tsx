import { NoteForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { todayYmd } from "@/lib/month";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New office line" };

export default async function AdminNewNotePage() {
  await requirePermission("notes.write.all");
  const people = await prisma.user.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });
  return (
    <>
      <p className="kicker">New line</p>
      <h1>Keep a line for someone on the shelf.</h1>
      <NoteForm desk="admin" people={people} ownerId={people[0]?.id} maxDate={todayYmd()} cancelHref="/admin/notes" notedOn={todayYmd()} />
    </>
  );
}
