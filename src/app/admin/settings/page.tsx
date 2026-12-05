import { Flash } from "@/components/flash";
import { one } from "@/lib/format";
import { readSettings } from "@/lib/settings";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Office settings" };

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const settings = await readSettings();
  return (
    <>
      <p className="kicker">Settings</p>
      <h1>Shelf and month flag.</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} ok="Settings saved." />
      <form action={saveSettings} className="form-grid">
        <label className="field">
          Company name
          <input name="companyName" defaultValue={settings.companyName} />
        </label>
        <label className="field">
          Support email
          <input name="supportEmail" type="email" defaultValue={settings.supportEmail} />
        </label>
        <label className="field">
          Shelf name
          <input name="shelfName" defaultValue={settings.shelfName} />
        </label>
        <label className="check">
          <input type="checkbox" name="monthEnabled" defaultChecked={settings.monthEnabled} />
          monthEnabled
        </label>
        <p className="muted">When monthEnabled is off, MONTH_COUNT skips and leaves the filed count unchanged.</p>
        <button className="btn btn-solid" type="submit">
          Save settings
        </button>
      </form>
    </>
  );
}
