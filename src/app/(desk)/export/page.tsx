import Link from "next/link";
import { ThinDate } from "@/components/date-chip";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Export" };

export default async function ExportPage() {
  const user = await requireUser();
  const all = user.role === "ADMIN" || can(user, "export.notes");
  const notes = await prisma.keptNote.findMany({
    where: all ? {} : { userId: user.id },
    orderBy: [{ notedOn: "asc" }, { personName: "asc" }],
    select: { id: true, personName: true, notedOn: true },
  });

  return (
    <>
      <div className="split">
        <div>
          <p className="kicker">Export</p>
          <h1>Name and date only.</h1>
          <p className="lede">
            The file has two columns: name and date. Sentences stay on the shelf.{" "}
            {all ? "This download includes every line on the install." : "This download includes your lines."}
          </p>
        </div>
        <Link className="btn btn-solid" href="/api/notes/export">
          Download CSV
        </Link>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>name</th>
              <th>date</th>
            </tr>
          </thead>
          <tbody>
            {notes.map((note) => (
              <tr key={note.id}>
                <td>{note.personName}</td>
                <td>
                  <ThinDate value={note.notedOn} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
