import Link from "next/link";
import { notFound } from "next/navigation";
import { ThinDate } from "@/components/date-chip";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteNote } from "@/server/note-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Office line" };

export default async function AdminNotePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("notes.read.all");
  const { id } = await params;
  const query = await searchParams;
  const note = await prisma.keptNote.findUnique({ where: { id }, include: { user: true } });
  if (!note) notFound();
  return (
    <>
      <Flash saved={one(query.saved)} error={one(query.error)} ok="The line is updated." />
      <article className="note-card stack">
        <ThinDate value={note.notedOn} />
        <h1>{note.personName}</h1>
        <p>{note.sentence}</p>
        <p className="muted">
          Kept by {note.user.name} · {note.user.email}
        </p>
      </article>
      <Link className="btn btn-ghost" href={`/admin/notes/${note.id}/edit`}>
        Edit this line
      </Link>
      <form action={deleteNote} className="form-grid">
        <input type="hidden" name="id" value={note.id} />
        <input type="hidden" name="desk" value="admin" />
        <label className="check">
          <input type="checkbox" name="confirm" />
          Remove this line from the shelf
        </label>
        <button className="btn btn-danger" type="submit">
          Remove
        </button>
      </form>
    </>
  );
}
