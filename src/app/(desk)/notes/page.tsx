import Link from "next/link";
import { Flash } from "@/components/flash";
import { NoteTable } from "@/components/note-table";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Lines" };

export default async function NotesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const q = one(query.q).trim();
  const scope = can(user, "notes.read.all") ? {} : { userId: user.id };
  const rows = await prisma.keptNote.findMany({
    where: scope,
    orderBy: [{ notedOn: "desc" }, { personName: "asc" }],
    include: { user: { select: { name: true } } },
  });
  const notes = rows.filter((note) => (q ? note.personName.toLowerCase().includes(q.toLowerCase()) : true));

  return (
    <>
      <div className="split">
        <div>
          <p className="kicker">Lines</p>
          <h1>Every line you can read.</h1>
        </div>
        <Link className="btn btn-solid" href="/notes/new">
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
        hrefBase="/notes"
        showKeeper={can(user, "notes.read.all")}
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
