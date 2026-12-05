import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { one, shortStamp } from "@/lib/format";
import { markNotificationRead } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Notices" };

export default async function NotificationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const rows = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <>
      <div className="split">
        <div>
          <p className="kicker">Notices</p>
          <h1>When a month is filed.</h1>
        </div>
        {rows.some((row) => !row.read) ? (
          <form action={markNotificationRead}>
            <input type="hidden" name="id" value="all" />
            <button className="btn btn-ghost" type="submit">
              Mark all read
            </button>
          </form>
        ) : null}
      </div>
      <Flash saved={one(query.saved)} ok="Notices updated." />
      <div className="stack">
        {rows.length ? (
          rows.map((row) => (
            <article className="card" key={row.id}>
              <p className="muted">
                {shortStamp(row.createdAt)} · {row.read ? "Read" : "Unread"}
              </p>
              <h2>{row.title}</h2>
              <p>{row.body}</p>
              {row.read ? null : (
                <form action={markNotificationRead}>
                  <input type="hidden" name="id" value={row.id} />
                  <button className="btn btn-ghost" type="submit">
                    Mark read
                  </button>
                </form>
              )}
            </article>
          ))
        ) : (
          <p className="muted">No notices yet. A filing creates one when you have a line in that month and notices are on.</p>
        )}
      </div>
    </>
  );
}
