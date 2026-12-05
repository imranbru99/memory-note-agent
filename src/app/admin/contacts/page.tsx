import Link from "next/link";
import { prisma } from "@/lib/db";
import { shortStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Messages" };

export default async function ContactsPage() {
  await requirePermission("messages.read");
  const rows = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <p className="kicker">Messages</p>
      <h1>From the contact form.</h1>
      {rows.length ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>When</th>
                <th>From</th>
                <th>Subject</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{shortStamp(row.createdAt)}</td>
                  <td>{row.name}</td>
                  <td>
                    <Link href={`/admin/contacts/${row.id}`}>{row.subject}</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="muted">No messages yet.</p>
      )}
    </>
  );
}
