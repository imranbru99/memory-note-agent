"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { sentenceIsHeld } from "@/lib/hold";
import type { FormState } from "@/lib/types";
import { cleanEmail, cleanText, validEmail } from "@/lib/validators";
import { getSessionUser } from "@/server/session";

export async function sendContact(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = cleanText(formData.get("name"), 80);
  const email = cleanEmail(formData.get("email"));
  const subject = cleanText(formData.get("subject"), 120);
  const message = String(formData.get("message") ?? "").slice(0, 4000);

  if (sentenceIsHeld(message) || sentenceIsHeld(subject)) {
    redirect("/matter");
  }

  if (name.length < 2) return { error: "Enter your name." };
  if (!validEmail(email)) return { error: "Enter a valid email." };
  if (subject.length < 3) return { error: "Add a subject." };
  if (message.trim().length < 12) return { error: "Write a message the office can read." };

  const user = await getSessionUser();
  const created = await prisma.contactMessage.create({
    data: {
      name,
      email,
      subject,
      message: message.trim(),
      userId: user?.id,
    },
  });
  await writeAudit(user?.id ?? null, "contact.create", "ContactMessage", created.id, `Message from ${email}: ${subject}.`);
  revalidatePath("/admin/contacts");
  redirect("/contact?saved=1");
}
