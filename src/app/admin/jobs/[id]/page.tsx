import Link from "next/link";
import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { one, shortStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Job" };

export default async function JobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <>
      <p className="kicker">Job</p>
      <h1>{job.type}</h1>
      <Flash saved={one(query.saved)} ok="The job is waiting." />
      <div className="card stack">
        <p>Status: {job.status}</p>
        <p>Attempts: {job.attempts}</p>
        <p>Run at: {shortStamp(job.runAt)}</p>
        <p>Queued by: {job.createdBy?.name || "System"}</p>
        <p>Payload: {job.payload}</p>
        <p>Result: {job.result || "None yet."}</p>
        {job.lastError ? <p>Last error: {job.lastError}</p> : null}
      </div>
      <Link href="/admin/jobs">Back to the queue</Link>
    </>
  );
}
