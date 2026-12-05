import { notFound, redirect } from "next/navigation";
import { NoteForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { todayYmd } from "@/lib/month";
import { canWriteNote } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Edit line" };

export default async function EditNotePage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const note = await prisma.keptNote.findUnique({ where: { id } });
  if (!note) notFound();
  if (!canWriteNote(user, note.userId)) redirect("/forbidden");
  return (
    <>
      <p className="kicker">Edit</p>
      <h1>Correct this line.</h1>
      <NoteForm
        desk="desk"
        id={note.id}
        personName={note.personName}
        notedOn={note.notedOn}
        sentence={note.sentence}
        maxDate={todayYmd()}
        cancelHref={`/notes/${note.id}`}
      />
    </>
  );
}
