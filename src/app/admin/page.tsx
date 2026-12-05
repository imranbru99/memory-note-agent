import Link from "next/link";
import { prisma } from "@/lib/db";
import { currentMonthKey, monthTitle } from "@/lib/month";
import { readSettings } from "@/lib/settings";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Office" };

export default async function AdminHome() {
  await requireDesk();
  const settings = await readSettings();
  const monthKey = currentMonthKey();
  const [people, notes, pending, filing, messages] = await Promise.all([
    prisma.user.count(),
    prisma.keptNote.count(),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.monthFiling.findUnique({ where: { monthKey } }),
    prisma.contactMessage.count(),
  ]);

  return (
    <>
      <p className="kicker">Office</p>
      <h1>{settings.companyName}</h1>
      <p className="lede">
        {monthTitle(monthKey)} filed count is {filing ? filing.count : "not filed"}. monthEnabled is{" "}
        {settings.monthEnabled ? "on" : "off"}. {pending} job{pending === 1 ? "" : "s"} waiting.
      </p>
      <div className="grid-3">
        <article className="stat">
          <p className="kicker">People</p>
          <b>{people}</b>
          <Link href="/admin/users">Open the directory</Link>
        </article>
        <article className="stat">
          <p className="kicker">Lines</p>
          <b>{notes}</b>
          <Link href="/admin/notes">Read the shelf</Link>
        </article>
        <article className="stat">
          <p className="kicker">Messages</p>
          <b>{messages}</b>
          <Link href="/admin/contacts">Open messages</Link>
        </article>
      </div>
      <div className="cluster">
        <Link className="btn btn-solid" href="/admin/jobs">
          Run the month job
        </Link>
        <Link className="btn btn-ghost" href="/admin/filing">
          See filings
        </Link>
      </div>
    </>
  );
}
