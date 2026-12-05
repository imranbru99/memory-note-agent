import { NoteTable } from "@/components/note-table";
import { prisma } from "@/lib/db";
import { currentMonthKey, monthTitle, previousMonthKey } from "@/lib/month";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Earlier" };

export default async function EarlierPage() {
  const user = await requireUser();
  const monthKey = currentMonthKey();
  const prevKey = previousMonthKey();
  const scope = can(user, "notes.read.all") ? {} : { userId: user.id };
  const notes = await prisma.keptNote.findMany({
    where: { ...scope, notedOn: { lt: `${monthKey}-01` } },
    orderBy: { notedOn: "desc" },
    include: { user: { select: { name: true } } },
  });

  return (
    <>
      <p className="kicker">Earlier</p>
      <h1>Before {monthTitle(monthKey)}</h1>
      <p className="lede">
        These lines sit outside the current filing. {monthTitle(prevKey)} is the previous calendar month. They stay
        readable and they do not change the filed count.
      </p>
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
