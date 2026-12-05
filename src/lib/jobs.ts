import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { MONTH_COUNT, currentMonthKey, filingLine } from "@/lib/month";
import { monthEnabled } from "@/lib/settings";

export async function fileMonthCount(actorId: string | null) {
  const enabled = await monthEnabled();
  const monthKey = currentMonthKey();
  const existing = await prisma.monthFiling.findUnique({ where: { monthKey } });

  if (!enabled) {
    await writeAudit(
      actorId,
      "month.skip",
      "MonthFiling",
      existing?.id ?? null,
      `Skipped ${monthKey} because monthEnabled is off. The filed count was left unchanged.`,
    );
    return `Skipped ${monthKey} because monthEnabled is off. The filed count was left unchanged.`;
  }

  const count = await prisma.keptNote.count({
    where: { notedOn: { startsWith: monthKey } },
  });
  const summary = filingLine(count, monthKey);
  const filing = await prisma.monthFiling.upsert({
    where: { monthKey },
    update: { count, summary, filedAt: new Date() },
    create: { monthKey, count, summary },
  });

  const owners = await prisma.keptNote.findMany({
    where: { notedOn: { startsWith: monthKey } },
    distinct: ["userId"],
    select: { userId: true, user: { select: { notifyOnFiling: true } } },
  });
  for (const owner of owners) {
    if (!owner.user.notifyOnFiling) continue;
    await prisma.notification.create({
      data: {
        userId: owner.userId,
        title: "Month filed",
        body: `MONTH_COUNT filed ${count} for ${monthKey}. ${summary}`,
      },
    });
  }

  await writeAudit(actorId, "month.file", "MonthFiling", filing.id, `Filed count ${count} for ${monthKey}.`);
  return `Filed count ${count} for ${monthKey}.`;
}

export async function enqueueMonthCount(createdById: string, runAt = new Date()) {
  const pending = await prisma.job.findFirst({
    where: { type: MONTH_COUNT, status: "pending" },
    select: { id: true },
  });
  if (pending) return null;
  return prisma.job.create({
    data: {
      type: MONTH_COUNT,
      payload: "{}",
      status: "pending",
      runAt,
      createdById,
    },
  });
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      if (job.type !== MONTH_COUNT) {
        throw new Error(`No handler is registered for job type ${job.type}.`);
      }
      const result = await fileMonthCount(job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
