import { prisma } from "@/lib/db";

export type Brand = {
  companyName: string;
  supportEmail: string;
  shelfName: string;
  monthEnabled: boolean;
};

const FALLBACK: Brand = {
  companyName: "Kept Line",
  supportEmail: "desk@keptline.test",
  shelfName: "Stone shelf",
  monthEnabled: true,
};

export async function readSettings(): Promise<Brand> {
  const rows = await prisma.setting.findMany();
  const map = new Map(rows.map((row) => [row.key, row.value]));
  return {
    companyName: map.get("companyName") || FALLBACK.companyName,
    supportEmail: map.get("supportEmail") || FALLBACK.supportEmail,
    shelfName: map.get("shelfName") || FALLBACK.shelfName,
    monthEnabled: map.get("monthEnabled") !== "false",
  };
}

export async function monthEnabled() {
  const row = await prisma.setting.findUnique({ where: { key: "monthEnabled" } });
  if (!row) return true;
  return row.value !== "false";
}

export async function publicBrand() {
  try {
    return await readSettings();
  } catch {
    return FALLBACK;
  }
}
