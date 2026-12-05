import type { SessionUser } from "@/lib/types";

export const PERMISSIONS = [
  {
    key: "notes.read.own",
    name: "Read own lines",
    description: "View the signed-in person kept lines.",
  },
  {
    key: "notes.write.own",
    name: "Edit own lines",
    description: "Add, update, and remove the signed-in person kept lines.",
  },
  {
    key: "notes.read.all",
    name: "Read every line",
    description: "View kept lines for every person on this install.",
  },
  {
    key: "notes.write.all",
    name: "Edit every line",
    description: "Add, update, and remove kept lines for any person.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names and contact details. Role changes stay with an admin.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account and its lines. Admins only. Staff cannot delete users.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only. Staff cannot edit roles.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the MONTH_COUNT queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due MONTH_COUNT jobs and enqueue a filing.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change install settings, including the monthEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit plans, quotes, and the media register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.notes",
    name: "Export every line",
    description: "Download a CSV of every name and date on this install.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["notes.read.own", "notes.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isDeskRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}

export function canReadNote(user: SessionUser, ownerId: string) {
  return can(user, "notes.read.all") || (user.id === ownerId && can(user, "notes.read.own"));
}

export function canWriteNote(user: SessionUser, ownerId: string) {
  return can(user, "notes.write.all") || (user.id === ownerId && can(user, "notes.write.own"));
}
