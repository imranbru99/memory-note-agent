import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { shortStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Message" };

export default async function ContactPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("messages.read");
  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <>
      <p className="kicker">Message</p>
      <h1>{message.subject}</h1>
      <p className="muted">
        {message.name} · {message.email} · {shortStamp(message.createdAt)}
      </p>
      <article className="card">
        <p>{message.message}</p>
      </article>
      <Link href="/admin/contacts">All messages</Link>
    </>
  );
}
