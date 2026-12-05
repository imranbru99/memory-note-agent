import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });

  const all = user.role === "ADMIN" || can(user, "export.notes");
  const notes = await prisma.keptNote.findMany({
    where: all ? {} : { userId: user.id },
    orderBy: [{ notedOn: "asc" }, { personName: "asc" }],
    select: { personName: true, notedOn: true },
  });
  const csv = toCsv([
    ["name", "date"],
    ...notes.map((note) => [note.personName, note.notedOn]),
  ]);

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="kept-line-names-dates.csv"',
      "Cache-Control": "no-store",
    },
  });
}
