import { prisma } from "@/lib/db";
import { shortStamp } from "@/lib/format";
import { monthTitle } from "@/lib/month";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Filings" };

export default async function FilingAdminPage() {
  await requireDesk();
  const rows = await prisma.monthFiling.findMany({ orderBy: { monthKey: "desc" } });
  return (
    <>
      <p className="kicker">Filing</p>
      <h1>Months the job has filed.</h1>
      <p className="lede">Each row is the count MONTH_COUNT wrote for that calendar month.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Month</th>
              <th>Filed count</th>
              <th>Summary</th>
              <th>Filed</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{monthTitle(row.monthKey)}</td>
                <td>{row.count}</td>
                <td>{row.summary}</td>
                <td>{shortStamp(row.filedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
