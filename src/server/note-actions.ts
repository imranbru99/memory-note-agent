"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { sentenceIsHeld } from "@/lib/hold";
import { enqueueMonthCount } from "@/lib/jobs";
import { isFutureYmd, isYmd } from "@/lib/month";
import { can, canWriteNote } from "@/lib/permissions";
import type { FormState } from "@/lib/types";
import { cleanText, sentenceError, validPersonName } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refreshNotes() {
  revalidatePath("/dashboard");
  revalidatePath("/notes");
  revalidatePath("/month");
  revalidatePath("/earlier");
  revalidatePath("/export");
  revalidatePath("/admin");
  revalidatePath("/admin/notes");
  revalidatePath("/admin/filing");
  revalidatePath("/");
}

export async function saveNote(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const rawSentence = String(formData.get("sentence") ?? "").slice(0, 4000);
  if (sentenceIsHeld(rawSentence)) {
    await writeAudit(actor.id, "note.held", "KeptNote", null, "A line was not kept.");
    redirect("/matter");
  }

  const id = String(formData.get("id") || "");
  const personName = cleanText(formData.get("personName"), 80);
  const notedOn = String(formData.get("notedOn") || "").trim();
  const sentence = rawSentence.trim();
  const desk = String(formData.get("desk") || "") === "admin" ? "admin" : "desk";

  if (!can(actor, "notes.write.own") && !can(actor, "notes.write.all")) redirect("/forbidden");
  if (!validPersonName(personName)) return { error: "Enter the name on this line." };
  if (!isYmd(notedOn)) return { error: "Choose a real calendar date." };
  if (isFutureYmd(notedOn)) return { error: "That date is still ahead." };
  const sentenceProblem = sentenceError(sentence);
  if (sentenceProblem) return { error: sentenceProblem };

  let ownerId = actor.id;
  if (id) {
    const existing = await prisma.keptNote.findUnique({ where: { id } });
    if (!existing) return { error: "That line is no longer on the shelf." };
    if (!canWriteNote(actor, existing.userId)) redirect("/forbidden");
    ownerId = existing.userId;
    if (can(actor, "notes.write.all")) {
      const requested = String(formData.get("ownerId") || "");
      if (requested) ownerId = requested;
    }
  } else if (can(actor, "notes.write.all")) {
    const requested = String(formData.get("ownerId") || "");
    if (requested) ownerId = requested;
  }

  const owner = await prisma.user.findUnique({ where: { id: ownerId } });
  if (!owner || !owner.active) return { error: "Choose a person who can keep this line." };

  if (id) {
    await prisma.keptNote.update({
      where: { id },
      data: { personName, notedOn, sentence, userId: ownerId },
    });
    await writeAudit(actor.id, "note.update", "KeptNote", id, `Updated the line for ${personName} on ${notedOn}.`);
    await enqueueMonthCount(actor.id);
    refreshNotes();
    redirect(desk === "admin" ? `/admin/notes/${id}?saved=1` : `/notes/${id}?saved=1`);
  }

  const created = await prisma.keptNote.create({
    data: { personName, notedOn, sentence, userId: ownerId },
  });
  await writeAudit(actor.id, "note.create", "KeptNote", created.id, `Kept a line for ${personName} on ${notedOn}.`);
  await enqueueMonthCount(actor.id);
  refreshNotes();
  redirect(desk === "admin" ? `/admin/notes/${created.id}?saved=1` : `/notes/${created.id}?saved=1`);
}

export async function deleteNote(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const desk = String(formData.get("desk") || "") === "admin" ? "admin" : "desk";
  const back = desk === "admin" ? `/admin/notes/${id}` : `/notes/${id}`;
  if (formData.get("confirm") !== "on") redirect(`${back}?error=confirm`);
  const existing = await prisma.keptNote.findUnique({ where: { id } });
  if (!existing) redirect(desk === "admin" ? "/admin/notes" : "/notes");
  if (!canWriteNote(actor, existing.userId)) redirect("/forbidden");
  await prisma.keptNote.delete({ where: { id } });
  await writeAudit(actor.id, "note.delete", "KeptNote", id, `Removed the line for ${existing.personName} on ${existing.notedOn}.`);
  await enqueueMonthCount(actor.id);
  refreshNotes();
  redirect(desk === "admin" ? "/admin/notes?saved=1" : "/notes?saved=1");
}
