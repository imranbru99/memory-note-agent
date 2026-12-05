import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/db";
import { sentenceIsHeld } from "../src/lib/hold";
import { enqueueMonthCount, processDueJobs } from "../src/lib/jobs";
import { currentMonthKey, previousMonthKey, ymd } from "../src/lib/month";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

function article(blocks: string[]) {
  return blocks.join("\n\n");
}

function seedDays(now: Date) {
  const today = now.getDate();
  const days = today >= 5 ? [1, 3, 5] : today === 4 ? [1, 2, 4] : today === 3 ? [1, 2, 3] : today === 2 ? [1, 1, 2] : [1, 1, 1];
  const current = days.map((day) => ymd(now.getFullYear(), now.getMonth(), day));
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 18);
  const previous = ymd(prev.getFullYear(), prev.getMonth(), prev.getDate());
  return { current, previous };
}

async function main() {
  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.keptNote.deleteMany();
  await prisma.monthFiling.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = [];
  for (const item of PERMISSIONS) {
    permissionRows.push(await prisma.permission.create({ data: item }));
  }
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Kept Line install, including role permissions, account deletion, and the monthEnabled flag.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Office desk. Read lines, run MONTH_COUNT, and edit the journal. Cannot edit roles or delete users.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Personal shelf. Keep a name, a date, and one sentence of your own.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const staffPerms = await prisma.rolePermission.findMany({
    where: { roleId: staffRole.id },
    include: { permission: true },
  });
  const staffKeys = new Set(staffPerms.map((row) => row.permission.key));
  if (staffKeys.has("users.delete") || staffKeys.has("roles.write")) {
    throw new Error("Staff must not hold role edit or user delete.");
  }

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@keptline.test",
      passwordHash: adminHash,
      name: "Lila Hart",
      phone: "503-555-0142",
      address: "8 Stone Street",
      roleId: adminRole.id,
    },
  });
  await prisma.user.create({
    data: {
      email: "staff@keptline.test",
      passwordHash: staffHash,
      name: "Tomas Reed",
      phone: "503-555-0148",
      address: "8 Stone Street",
      roleId: staffRole.id,
    },
  });
  const member = await prisma.user.create({
    data: {
      email: "user@keptline.test",
      passwordHash: userHash,
      name: "Naomi Pell",
      phone: "503-555-0190",
      address: "14 Cedar Court",
      roleId: userRole.id,
      notifyOnFiling: true,
    },
  });

  const now = new Date();
  const monthKey = currentMonthKey(now);
  const prevKey = previousMonthKey(now);
  const dates = seedDays(now);
  const lines = [
    {
      personName: "Mara Ellison",
      notedOn: dates.current[0],
      sentence: "She left the blue mug on the windowsill after breakfast.",
    },
    {
      personName: "Jonah Pell",
      notedOn: dates.current[1],
      sentence: "He counted three yellow leaves still holding the elm.",
    },
    {
      personName: "Ada Voss",
      notedOn: dates.current[2],
      sentence: "We walked the long way home because the bakery lights were on.",
    },
    {
      personName: "Ruth Calder",
      notedOn: dates.previous,
      sentence: "The kitchen stayed quiet and the radio stayed low.",
    },
  ];

  for (const line of lines) {
    if (sentenceIsHeld(line.sentence)) throw new Error("Seed sentences must stay ordinary.");
    await prisma.keptNote.create({ data: { ...line, userId: member.id } });
  }

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Kept Line" },
      { key: "supportEmail", value: "desk@keptline.test" },
      { key: "shelfName", value: "Stone shelf" },
      { key: "monthEnabled", value: "true" },
    ],
  });

  const queued = await enqueueMonthCount(admin.id);
  if (!queued) throw new Error("Seed should queue MONTH_COUNT.");
  const summary = await processDueJobs();
  if (summary.failed || summary.completed < 1) throw new Error("Seeded MONTH_COUNT failed.");

  const currentCount = await prisma.keptNote.count({ where: { notedOn: { startsWith: monthKey } } });
  const previousCount = await prisma.keptNote.count({ where: { notedOn: { startsWith: prevKey } } });
  if (currentCount !== 3) throw new Error(`Expected 3 notes in ${monthKey}, found ${currentCount}.`);
  if (previousCount !== 1) throw new Error(`Expected 1 note in ${prevKey}, found ${previousCount}.`);

  const filing = await prisma.monthFiling.findUnique({ where: { monthKey } });
  if (!filing || filing.count !== 3) throw new Error(`Filed count is ${filing?.count ?? "missing"}, expected 3.`);

  const notices = await prisma.notification.count({ where: { userId: member.id, title: "Month filed" } });
  if (notices < 1) throw new Error("MONTH_COUNT should leave a notice for the member.");

  await enqueueMonthCount(admin.id);

  await prisma.blogPost.createMany({
    data: [
      {
        slug: "one-name-one-date-one-sentence",
        title: "One name, one date, one sentence",
        excerpt: "A Kept Line note stops when the sentence ends. That limit is the whole product.",
        authorName: "Lila Hart",
        published: true,
        publishedAt: new Date("2026-11-02T15:00:00.000Z"),
        content: article([
          "I started the paper shelf because diaries grew a second sentence that guessed. The card on Stone Street had room for a name, a thin black date, and one sentence. If I wanted another thought, it waited for another card.",
          "Kept Line keeps that rule. The name is the person the sentence is about. The date is a calendar day that has already arrived. The sentence ends once. A second period is refused, and so is a line break.",
          "Mara Ellison has a line about a blue mug. Jonah Pell has a line about yellow leaves. Ada Voss has a line about bakery lights. Each one can be read a month later without me translating a paragraph.",
          "The shelf is warmer when the sentence is ordinary. A mug, a leaf, a walk. Those are the lines the product is built to keep.",
        ]),
      },
      {
        slug: "what-month-count-files",
        title: "What MONTH_COUNT files",
        excerpt: "The job writes how many notes fall in the current calendar month. It does not retell them.",
        authorName: "Lila Hart",
        published: true,
        publishedAt: new Date("2026-11-09T15:00:00.000Z"),
        content: article([
          "MONTH_COUNT is the only job. It looks at the calendar month that is open today and counts notes whose date falls inside it. That number is the filed count.",
          "monthEnabled controls the write. When the flag is on, the job stores the count and a short summary. When the flag is off, the job records a skip and leaves the stored count unchanged. I use the off position when I am correcting dates and I do not want the queue to move the number yet.",
          "The office button and npm run jobs call the same worker. A waiting row has not filed. A completed row keeps the sentence the worker returned, such as the filed count for the month key.",
          "On the seed shelf, three notes sit in the current month and one note sits in the previous month. The filed count is 3. The earlier line stays readable and stays out of the number.",
        ]),
      },
      {
        slug: "the-line-from-last-month",
        title: "The line from last month",
        excerpt: "A note dated in the previous month remains on the earlier list. It does not change this month count.",
        authorName: "Tomas Reed",
        published: true,
        publishedAt: new Date("2026-11-16T15:00:00.000Z"),
        content: article([
          "People sometimes think a kept line expires when the month turns. It does not. Ruth Calder has a November line about a quiet kitchen. December filing does not absorb it and does not erase it.",
          "The earlier list is the place for those dates. Open it when you want the sentence. Open this month when you want the filed count. The two screens answer different questions.",
          "If you move a line from last month into this month by editing the date, the live count changes. The filed count changes only when MONTH_COUNT runs again and monthEnabled is on.",
          "I like that pause. A date correction should be deliberate, and the number on the filing should move only when the office or the command runs the job.",
        ]),
      },
      {
        slug: "a-csv-of-names-and-dates",
        title: "A CSV of names and dates",
        excerpt: "The download has two columns. The sentence stays on the desk.",
        authorName: "Lila Hart",
        published: true,
        publishedAt: new Date("2026-11-23T15:00:00.000Z"),
        content: article([
          "The export is narrow on purpose. The header is name,date. Each following row is the person on the line and the calendar day. There is no sentence column, no email, and no account name unless that name is the name on the line.",
          "A member downloads their own rows. Staff and admins with export permission download every name and date on the install. If you need the sentence, stay on the desk. The file is for a list you can sort, not for the words you kept.",
          "I take that file when I want to see which days have a line and which names repeat. I do not add a conclusion column and then pretend Kept Line wrote it.",
          "Open it in a spreadsheet if you like. The product still ends at the sentence on the shelf and the count the job filed.",
        ]),
      },
      {
        slug: "correcting-a-kept-sentence",
        title: "Correcting a kept sentence",
        excerpt: "A past line stays editable. The next MONTH_COUNT run files the count again.",
        authorName: "Lila Hart",
        published: false,
        publishedAt: new Date("2026-11-30T15:00:00.000Z"),
        content: article([
          "A sentence can be wrong in a small way. Maybe the mug was green. Open the line, replace the sentence, and save. The name and the date can change too, as long as the date is not in the future and the sentence is still one sentence.",
          "Saving queues MONTH_COUNT. If monthEnabled is on, the next run files how many notes fall in the current calendar month. Moving a date out of this month lowers that live number. Moving a date in raises it.",
          "This essay is a draft. It stays off the public journal until an editor publishes it.",
          "The shelf still refuses a second sentence. Correction is not a chance to write a paragraph.",
        ]),
      },
    ],
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Helen Cho",
        role: "Keeps a household shelf",
        quote: "I write one sentence after supper. The month ends as a number I can trust.",
        sortOrder: 1,
      },
      {
        name: "Chris Adelayo",
        role: "Sorts the name and date file",
        quote: "The CSV is only names and dates. I read the sentences on the desk, where they belong.",
        sortOrder: 2,
      },
      {
        name: "Nadia Rahman",
        role: "Leaves last month where it is",
        quote: "November stays on the earlier list. December filing does not swallow it.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Shelf",
        price: "$0",
        period: "on this install",
        description: "A member account, your own lines, and the filed count for the month.",
        features: "Name, date, and one sentence\nYour own CSV of names and dates\nNotices when a month you appear in is filed",
        highlighted: false,
        sortOrder: 1,
      },
      {
        name: "Desk",
        price: "$18",
        period: "written price",
        description: "A household shelf with a shared month count. No card is charged here.",
        features: "Lines for the people you name\nEarlier months kept apart from the count\nDark and light stone",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "Office",
        price: "$42",
        period: "written price",
        description: "Staff run the queue and the journal. Role edits and account deletion stay with an admin.",
        features: "MONTH_COUNT from the office button\nAudit of filings\nNo checkout on this install",
        highlighted: false,
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Stone chip",
        path: "brand/stone-chip",
        mime: "text/plain",
        note: "The warm stone surface behind a kept line. It is a color in the stylesheet, not an uploaded file.",
      },
      {
        name: "Thin black date",
        path: "brand/thin-date",
        mime: "text/plain",
        note: "A light-weight serif date in black, with a one-pixel rule, on a stone chip that stays light in both themes.",
      },
      {
        name: "Serif title",
        path: "brand/serif-title",
        mime: "text/plain",
        note: "Fraunces titles for the shelf name and for the person on a line.",
      },
    ],
  });
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
