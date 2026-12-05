import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Media register" };

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const rows = await prisma.mediaAsset.findMany({ orderBy: { name: "asc" } });
  return (
    <>
      <p className="kicker">Media</p>
      <h1>A register of marks, not an upload.</h1>
      <p className="lede">Rows name the stone chip, the thin black date, and the serif title. Nothing is uploaded.</p>
      <Flash saved={one(query.saved)} error={one(query.error)} ok="Register updated." />
      {rows.map((row) => (
        <form action={saveMedia} className="card form-grid" key={row.id}>
          <input type="hidden" name="id" value={row.id} />
          <label className="field">
            Name
            <input name="name" defaultValue={row.name} />
          </label>
          <label className="field">
            Path
            <input name="path" defaultValue={row.path} />
          </label>
          <label className="field">
            Mime
            <input name="mime" defaultValue={row.mime} />
          </label>
          <label className="field">
            Note
            <textarea name="note" defaultValue={row.note} />
          </label>
          <button className="btn btn-solid" type="submit">
            Save mark
          </button>
        </form>
      ))}
      {rows.map((row) => (
        <form action={deleteMedia} key={`del-${row.id}`} className="cluster">
          <input type="hidden" name="id" value={row.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Remove {row.name}
          </label>
          <button className="btn btn-danger" type="submit">
            Remove
          </button>
        </form>
      ))}
      <h2>Add a mark</h2>
      <form action={saveMedia} className="form-grid">
        <label className="field">
          Name
          <input name="name" />
        </label>
        <label className="field">
          Path
          <input name="path" />
        </label>
        <label className="field">
          Mime
          <input name="mime" defaultValue="text/plain" />
        </label>
        <label className="field">
          Note
          <textarea name="note" />
        </label>
        <button className="btn btn-solid" type="submit">
          Add mark
        </button>
      </form>
    </>
  );
}
