import Link from "next/link";
import { readSettings } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await requireUser();
  const settings = await readSettings();
  return (
    <>
      <p className="kicker">Settings</p>
      <h1>What you can change here.</h1>
      <div className="card stack">
        <p>
          Notices are {user.notifyOnFiling ? "on" : "off"} for your account. Change that on your{" "}
          <Link href="/profile">profile</Link>.
        </p>
        <p>
          {settings.companyName} uses the shelf name {settings.shelfName}. Support mail is {settings.supportEmail}.
          monthEnabled is {settings.monthEnabled ? "on" : "off"}.
        </p>
        <p className="muted">The month flag and the shelf name are office settings. Members do not change them here.</p>
      </div>
    </>
  );
}
