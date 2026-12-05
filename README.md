# Kept Line

Kept Line keeps a note as a name, a date, and one sentence. The date is set in a thin black type on warm stone. Titles are serif. Day stone and night stone share the same shelf.

The `MONTH_COUNT` job files how many notes fall in the current calendar month. Notes from the previous month stay on the earlier list and stay out of that number.

`monthEnabled` controls the job. When the flag is on, `MONTH_COUNT` writes the count. When it is off, the job records a skip and leaves the filed count unchanged.

If a sentence contains kill myself, suicide, want to die, or end my life, Kept Line does not store it. The page shows only: You matter. Contact local emergency services. US 988.

Staff can run the office. Staff cannot edit roles and cannot delete users. Those two actions stay with an admin, and the server actions refuse them for a staff session.

The seed keeps three ordinary notes in the current calendar month and one ordinary note in the previous month. The filed count is 3.

Website: https://imrandev.bd

## Features

- **One-sentence notes.** Each record is a name, a date, and one sentence. The form refuses a second sentence.
- **Month filing.** MONTH_COUNT writes how many notes fall in the current calendar month.
- **monthEnabled.** The flag lets the office pause filing without deleting the last count.
- **Roles.** ADMIN, STAFF, and USER. Staff cannot edit roles or delete users.
- **Name and date CSV.** The download has two columns: name and date. The sentence is not in the file.
- **Journal.** A real journal of essays about the shelf, the count, and the CSV.
- **Stone themes.** Day stone and night stone. Titles stay serif. The date chip stays thin and black.
- **Notices.** People who ask for them hear when a month they appear in is filed.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, Prisma, SQLite at `prisma/dev.db`, bcryptjs, and jose (HS256 httpOnly JWT) with middleware. Roles are ADMIN, STAFF, and USER. The only job type is `MONTH_COUNT`.

There is no Redis, email delivery, checkout, file upload, or live model call.

## Setup

```bash
cd apps/memory-note-agent
npm install
npx prisma migrate deploy
npm run db:seed
npm run build
npm run jobs
```

`npm run jobs` processes due `MONTH_COUNT` rows from the command line. The office jobs page has a button that does the same work.

## Logins

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@keptline.test | Admin12345! |
| Staff | staff@keptline.test | Staff12345! |
| Member | user@keptline.test | User12345! |

## Pages

Public: `/`, `/about`, `/how-it-works`, `/the-line`, `/filing`, `/features`, `/pricing`, `/blog`, `/blog/[slug]`, `/faq`, `/contact`, `/privacy`, `/terms`, `/disclaimer`, `/accessibility`, `/login`, `/register`, `/server-error`.

Desk: `/dashboard`, `/notes`, `/notes/new`, `/notes/[id]`, `/notes/[id]/edit`, `/month`, `/earlier`, `/export`, `/guide`, `/notifications`, `/profile`, `/settings`.

Office: `/admin`, `/admin/notes`, `/admin/notes/new`, `/admin/notes/[id]`, `/admin/notes/[id]/edit`, `/admin/filing`, `/admin/users`, `/admin/users/new`, `/admin/users/[id]`, `/admin/roles`, `/admin/roles/[id]`, `/admin/permissions`, `/admin/jobs`, `/admin/jobs/[id]`, `/admin/audit`, `/admin/settings`, `/admin/blog`, `/admin/blog/new`, `/admin/blog/[id]`, `/admin/contacts`, `/admin/contacts/[id]`, `/admin/notifications`, `/admin/testimonials`, `/admin/pricing`, `/admin/media`.

Also `/forbidden`, `/matter`, `error.tsx`, `global-error.tsx`, and CSV at `/api/notes/export`. The CSV columns are name and date. There is no `/500` route.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
