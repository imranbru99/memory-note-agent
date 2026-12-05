import { prisma } from "@/lib/db";
import { shortStamp } from "@/lib/format";
import { currentMonthKey, monthTitle } from "@/lib/month";
import { readSettings } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "This month" };

export default async function MonthPage() {
  await requireUser();
  const settings = await readSettings();
  const monthKey = currentMonthKey();
  const filing = await prisma.monthFiling.findUnique({ where: { monthKey } });
  const count = await prisma.keptNote.count({ where: { notedOn: { startsWith: monthKey } } });

  return (
    <>
      <p className="kicker">This month</p>
      <h1>{monthTitle(monthKey)}</h1>
      <div className="grid-2">
        <article className="stat">
          <p className="kicker">Filed count</p>
          <b>{filing ? filing.count : "—"}</b>
          <p>{filing ? filing.summary : "MONTH_COUNT has not filed this month yet."}</p>
          {filing ? <p className="muted">Filed {shortStamp(filing.filedAt)}.</p> : null}
        </article>
        <article className="card stack">
          <h2>Live notes</h2>
          <p>{count} notes currently fall in this calendar month.</p>
          <p>
            monthEnabled is {settings.monthEnabled ? "on" : "off"}. When it is off, the next job leaves the filed count
            unchanged even if the live number moves.
          </p>
        </article>
      </div>
    </>
  );
}
