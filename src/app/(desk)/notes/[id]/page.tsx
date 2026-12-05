import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ThinDate } from "@/components/date-chip";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { canReadNote, canWriteNote } from "@/lib/permissions";
import { deleteNote } from "@/server/note-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Line" };

export default async function NotePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const note = await prisma.keptNote.findUnique({ where: { id }, include: { user: true } });
  if (!note) notFound();
  if (!canReadNote(user, note.userId)) redirect("/forbidden");
  const writable = canWriteNote(user, note.userId);

  return (
    <>
      <Flash saved={one(query.saved)} error={one(query.error)} ok="The line is updated." />
      <article className="note-card stack">
        <ThinDate value={note.notedOn} />
        <h1>{note.personName}</h1>
        <p>{note.sentence}</p>
        <p className="muted">Kept by {note.user.name}</p>
      </article>
      {writable ? (
        <div className="stack">
          <Link className="btn btn-ghost" href={`/notes/${note.id}/edit`}>
            Edit this line
          </Link>
          <form action={deleteNote} className="form-grid">
            <input type="hidden" name="id" value={note.id} />
            <input type="hidden" name="desk" value="desk" />
            <label className="check">
              <input type="checkbox" name="confirm" />
              Remove this line from the shelf
            </label>
            <button className="btn btn-danger" type="submit">
              Remove
            </button>
          </form>
        </div>
      ) : null}
    </>
  );
}
