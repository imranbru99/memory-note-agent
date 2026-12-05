import { prisma } from "@/lib/db";
import { shortStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All notices" };

export default async function AdminNotificationsPage() {
  await requirePermission("notifications.read");
  const rows = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    take: 80,
    include: { user: { select: { name: true, email: true } } },
  });
  return (
    <>
      <p className="kicker">Notices</p>
      <h1>Notices across accounts.</h1>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>Person</th>
              <th>Title</th>
              <th>Body</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{shortStamp(row.createdAt)}</td>
                <td>{row.user.name}</td>
                <td>{row.title}</td>
                <td>{row.body}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
