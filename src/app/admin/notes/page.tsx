import Link from "next/link";
import { Flash } from "@/components/flash";
import { NoteTable } from "@/components/note-table";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Office lines" };

export default async function AdminNotesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("notes.read.all");
  const query = await searchParams;
  const q = one(query.q).trim();
  const rows = await prisma.keptNote.findMany({
    orderBy: [{ notedOn: "desc" }, { personName: "asc" }],
    include: { user: { select: { name: true } } },
  });
  const notes = rows.filter((note) => (q ? note.personName.toLowerCase().includes(q.toLowerCase()) : true));

  return (
    <>
      <div className="split">
        <div>
          <p className="kicker">Lines</p>
          <h1>The whole shelf.</h1>
        </div>
        <Link className="btn btn-solid" href="/admin/notes/new">
          Keep a line
        </Link>
      </div>
      <Flash saved={one(query.saved)} ok="The shelf was updated." />
      <form className="filters" method="get">
        <label className="field">
          Name
          <input name="q" defaultValue={q} />
        </label>
        <button className="btn btn-ghost" type="submit">
          Filter
        </button>
      </form>
      <NoteTable
        hrefBase="/admin/notes"
        showKeeper
        notes={notes.map((note) => ({
          id: note.id,
          personName: note.personName,
          notedOn: note.notedOn,
          sentence: note.sentence,
          keeper: note.user.name,
        }))}
      />
    </>
  );
}
