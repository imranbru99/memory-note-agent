import Link from "next/link";
import { NoteTable } from "@/components/note-table";
import { prisma } from "@/lib/db";
import { currentMonthKey, filingLine, monthTitle, previousMonthKey } from "@/lib/month";
import { can } from "@/lib/permissions";
import { readSettings } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Desk" };

export default async function DashboardPage() {
  const user = await requireUser();
  const settings = await readSettings();
  const monthKey = currentMonthKey();
  const prevKey = previousMonthKey();
  const scope = can(user, "notes.read.all") ? {} : { userId: user.id };
  const [filing, current, earlier, unread] = await Promise.all([
    prisma.monthFiling.findUnique({ where: { monthKey } }),
    prisma.keptNote.findMany({
      where: { ...scope, notedOn: { startsWith: monthKey } },
      orderBy: { notedOn: "desc" },
      include: { user: { select: { name: true } } },
    }),
    prisma.keptNote.count({ where: { ...scope, notedOn: { startsWith: prevKey } } }),
    prisma.notification.count({ where: { userId: user.id, read: false } }),
  ]);

  return (
    <>
      <div className="split">
        <div>
          <p className="kicker">{settings.shelfName}</p>
          <h1>Hello, {user.name.split(" ")[0]}.</h1>
          <p className="lede">
            {filing ? filing.summary : `${monthTitle(monthKey)} has not been filed yet.`} monthEnabled is{" "}
            {settings.monthEnabled ? "on" : "off"}.
          </p>
        </div>
        <Link className="btn btn-solid" href="/notes/new">
          Keep a line
        </Link>
      </div>
      <div className="grid-3">
        <article className="stat">
          <p className="kicker">Filed count</p>
          <b>{filing ? filing.count : 0}</b>
          <p>{filing ? `Filed for ${monthTitle(filing.monthKey)}.` : "Waiting for MONTH_COUNT."}</p>
        </article>
        <article className="stat">
          <p className="kicker">Your view this month</p>
          <b>{current.length}</b>
          <p>{filingLine(current.length, monthKey)} in this view.</p>
        </article>
        <article className="stat">
          <p className="kicker">Previous month</p>
          <b>{earlier}</b>
          <p>
            {unread} unread {unread === 1 ? "notice" : "notices"}.
          </p>
        </article>
      </div>
      <section className="stack">
        <h2>Lines in {monthTitle(monthKey)}</h2>
        <NoteTable
          hrefBase="/notes"
          showKeeper={can(user, "notes.read.all")}
          notes={current.map((note) => ({
            id: note.id,
            personName: note.personName,
            notedOn: note.notedOn,
            sentence: note.sentence,
            keeper: note.user.name,
          }))}
        />
      </section>
    </>
  );
}
