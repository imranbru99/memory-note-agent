import { notFound } from "next/navigation";
import { NoteForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { todayYmd } from "@/lib/month";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit office line" };

export default async function AdminEditNotePage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("notes.write.all");
  const { id } = await params;
  const note = await prisma.keptNote.findUnique({ where: { id } });
  if (!note) notFound();
  const people = await prisma.user.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });
  return (
    <>
      <p className="kicker">Edit</p>
      <h1>Correct this line.</h1>
      <NoteForm
        desk="admin"
        id={note.id}
        personName={note.personName}
        notedOn={note.notedOn}
        sentence={note.sentence}
        ownerId={note.userId}
        people={people}
        maxDate={todayYmd()}
        cancelHref={`/admin/notes/${note.id}`}
      />
    </>
  );
}
