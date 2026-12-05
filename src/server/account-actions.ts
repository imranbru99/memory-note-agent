"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import type { FormState } from "@/lib/types";
import { cleanText } from "@/lib/validators";
import { requireUser } from "@/server/session";

export async function saveProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const name = cleanText(formData.get("name"), 80);
  const phone = cleanText(formData.get("phone"), 40);
  const address = cleanText(formData.get("address"), 180);
  const notifyOnFiling = formData.get("notifyOnFiling") === "on";
  const password = String(formData.get("password") || "");

  if (name.length < 2) return { error: "Enter your name." };
  if (password && (password.length < 8 || password.length > 72)) {
    return { error: "A replacement password must be 8 to 72 characters." };
  }

  await prisma.user.update({
    where: { id: actor.id },
    data: {
      name,
      phone,
      address,
      notifyOnFiling,
      ...(password ? { passwordHash: await bcrypt.hash(password, 10) } : {}),
    },
  });
  await writeAudit(actor.id, "profile.update", "User", actor.id, `Updated profile for ${actor.email}.`);
  revalidatePath("/profile");
  revalidatePath("/settings");
  revalidatePath("/dashboard");
  redirect("/profile?saved=1");
}

export async function markNotificationRead(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  if (id === "all") {
    await prisma.notification.updateMany({ where: { userId: actor.id, read: false }, data: { read: true } });
  } else {
    await prisma.notification.updateMany({ where: { id, userId: actor.id }, data: { read: true } });
  }
  revalidatePath("/notifications");
  revalidatePath("/dashboard");
  redirect("/notifications?saved=1");
}
