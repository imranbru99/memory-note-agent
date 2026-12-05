import Link from "next/link";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { one, shortStamp } from "@/lib/format";
import { enqueueMonthJob, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("jobs.read");
  const query = await searchParams;
  const jobs = await prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: true } });
  return (
    <>
      <p className="kicker">Jobs</p>
      <h1>MONTH_COUNT queue.</h1>
      <p className="lede">The button runs due jobs. npm run jobs does the same work from the project folder.</p>
      <Flash
        saved={one(query.saved)}
        processed={one(query.processed)}
        completed={one(query.completed)}
        failed={one(query.failed)}
        ok="Job queued."
      />
      <div className="cluster">
        <form action={enqueueMonthJob}>
          <button className="btn btn-ghost" type="submit">
            Queue this month
          </button>
        </form>
        <form action={processJobs}>
          <button className="btn btn-solid" type="submit">
            Run due jobs
          </button>
        </form>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Status</th>
              <th>When</th>
              <th>By</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link href={`/admin/jobs/${job.id}`}>{job.type}</Link>
                </td>
                <td>{job.status}</td>
                <td>{shortStamp(job.createdAt)}</td>
                <td>{job.createdBy?.name || "System"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
