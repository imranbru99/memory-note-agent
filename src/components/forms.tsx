"use client";

import { useActionState } from "react";
import { saveProfile } from "@/server/account-actions";
import { login, register } from "@/server/auth-actions";
import { savePost, saveUser } from "@/server/admin-actions";
import { sendContact } from "@/server/contact-actions";
import { saveNote } from "@/server/note-actions";
import type { FormState, PersonOption } from "@/lib/types";

function Err({ state }: { state: FormState }) {
  if (!state.error) return null;
  return (
    <p className="error-text" role="alert">
      {state.error}
    </p>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, { error: "" });
  return (
    <form action={action} className="form-grid">
      <input type="hidden" name="next" value={next} />
      <label className="field">
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label className="field">
        Password
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      <Err state={state} />
      <button className="btn btn-solid" type="submit" disabled={pending}>
        {pending ? "Opening…" : "Sign in"}
      </button>
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, { error: "" });
  return (
    <form action={action} className="form-grid">
      <label className="field">
        Your name
        <input name="name" autoComplete="name" required />
      </label>
      <label className="field">
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="field">
        Password
        <input name="password" type="password" autoComplete="new-password" required minLength={8} />
      </label>
      <Err state={state} />
      <button className="btn btn-solid" type="submit" disabled={pending}>
        {pending ? "Creating…" : "Create the shelf"}
      </button>
    </form>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, { error: "" });
  return (
    <form action={action} className="form-grid">
      <label className="field">
        Name
        <input name="name" required />
      </label>
      <label className="field">
        Email
        <input name="email" type="email" required />
      </label>
      <label className="field">
        Subject
        <input name="subject" required />
      </label>
      <label className="field">
        Message
        <textarea name="message" required />
      </label>
      <Err state={state} />
      <button className="btn btn-solid" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send to the office"}
      </button>
    </form>
  );
}

export function NoteForm({
  id = "",
  personName = "",
  notedOn = "",
  sentence = "",
  ownerId = "",
  people,
  desk,
  maxDate,
  cancelHref,
}: {
  id?: string;
  personName?: string;
  notedOn?: string;
  sentence?: string;
  ownerId?: string;
  people?: PersonOption[];
  desk: "admin" | "desk";
  maxDate: string;
  cancelHref: string;
}) {
  const [state, action, pending] = useActionState(saveNote, { error: "" });
  return (
    <form action={action} className="form-grid">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="desk" value={desk} />
      {people ? (
        <label className="field">
          Kept by
          <select name="ownerId" defaultValue={ownerId}>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} ({person.email})
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label className="field">
        Name
        <input name="personName" defaultValue={personName} required maxLength={80} />
      </label>
      <label className="field">
        Date
        <input name="notedOn" type="date" defaultValue={notedOn} max={maxDate} required />
      </label>
      <label className="field">
        One sentence
        <textarea name="sentence" defaultValue={sentence} maxLength={240} required />
      </label>
      <p className="muted">A line is one sentence. It ends with a period, question mark, or exclamation mark.</p>
      <Err state={state} />
      <div className="cluster">
        <button className="btn btn-solid" type="submit" disabled={pending}>
          {pending ? "Keeping…" : id ? "Update the line" : "Keep this line"}
        </button>
        <a className="btn btn-ghost" href={cancelHref}>
          Cancel
        </a>
      </div>
    </form>
  );
}

export function ProfileForm({
  name,
  phone,
  address,
  email,
  notifyOnFiling,
}: {
  name: string;
  phone: string;
  address: string;
  email: string;
  notifyOnFiling: boolean;
}) {
  const [state, action, pending] = useActionState(saveProfile, { error: "" });
  return (
    <form action={action} className="form-grid">
      <p className="muted">Signed in as {email}. Email stays with the office.</p>
      <label className="field">
        Name
        <input name="name" defaultValue={name} required />
      </label>
      <label className="field">
        Phone
        <input name="phone" defaultValue={phone} />
      </label>
      <label className="field">
        Address
        <input name="address" defaultValue={address} />
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnFiling" defaultChecked={notifyOnFiling} />
        Tell me when MONTH_COUNT files a month I have a line in
      </label>
      <label className="field">
        New password
        <input name="password" type="password" autoComplete="new-password" placeholder="Leave blank to keep the current password" />
      </label>
      <Err state={state} />
      <button className="btn btn-solid" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}

export function UserForm({
  id = "",
  name = "",
  email = "",
  phone = "",
  address = "",
  roleId = "",
  active = true,
  notifyOnFiling = true,
  roles,
  lockRole,
}: {
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  roleId?: string;
  active?: boolean;
  notifyOnFiling?: boolean;
  roles: Array<{ id: string; name: string }>;
  lockRole: boolean;
}) {
  const [state, action, pending] = useActionState(saveUser, { error: "" });
  return (
    <form action={action} className="form-grid">
      <input type="hidden" name="id" value={id} />
      <label className="field">
        Name
        <input name="name" defaultValue={name} required />
      </label>
      <label className="field">
        Email
        <input name="email" type="email" defaultValue={email} required />
      </label>
      <label className="field">
        Phone
        <input name="phone" defaultValue={phone} />
      </label>
      <label className="field">
        Address
        <input name="address" defaultValue={address} />
      </label>
      <label className="field">
        Role
        {lockRole ? (
          <>
            <input type="hidden" name="roleId" value={roleId} />
            <input value={roles.find((role) => role.id === roleId)?.name || "Member"} disabled />
            <span className="muted">Staff cannot edit roles.</span>
          </>
        ) : (
          <select name="roleId" defaultValue={roleId}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        )}
      </label>
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={active} />
        Active
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnFiling" defaultChecked={notifyOnFiling} />
        Notify when a month is filed
      </label>
      <label className="field">
        {id ? "Replacement password" : "Password"}
        <input name="password" type="password" autoComplete="new-password" />
      </label>
      <Err state={state} />
      <button className="btn btn-solid" type="submit" disabled={pending}>
        {pending ? "Saving…" : id ? "Update account" : "Create account"}
      </button>
    </form>
  );
}

export function PostForm({
  id = "",
  title = "",
  slug = "",
  excerpt = "",
  content = "",
  authorName = "",
  published = false,
}: {
  id?: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  authorName?: string;
  published?: boolean;
}) {
  const [state, action, pending] = useActionState(savePost, { error: "" });
  return (
    <form action={action} className="form-grid">
      <input type="hidden" name="id" value={id} />
      <label className="field">
        Title
        <input name="title" defaultValue={title} required />
      </label>
      <label className="field">
        Slug
        <input name="slug" defaultValue={slug} />
      </label>
      <label className="field">
        Author
        <input name="authorName" defaultValue={authorName} />
      </label>
      <label className="field">
        Excerpt
        <textarea name="excerpt" defaultValue={excerpt} />
      </label>
      <label className="field">
        Body
        <textarea name="content" defaultValue={content} />
      </label>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={published} />
        Published
      </label>
      <Err state={state} />
      <button className="btn btn-solid" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save post"}
      </button>
    </form>
  );
}
