import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteTestimonial, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Quotes" };

export default async function TestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const rows = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <p className="kicker">Quotes</p>
      <h1>Lines people lend the home page.</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} ok="Quotes updated." />
      {rows.map((row) => (
        <form action={saveTestimonial} className="card form-grid" key={row.id}>
          <input type="hidden" name="id" value={row.id} />
          <label className="field">
            Name
            <input name="name" defaultValue={row.name} />
          </label>
          <label className="field">
            Role
            <input name="role" defaultValue={row.role} />
          </label>
          <label className="field">
            Quote
            <textarea name="quote" defaultValue={row.quote} />
          </label>
          <label className="field">
            Order
            <input name="sortOrder" type="number" defaultValue={row.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="published" defaultChecked={row.published} />
            Published
          </label>
          <button className="btn btn-solid" type="submit">
            Save quote
          </button>
        </form>
      ))}
      {rows.map((row) => (
        <form action={deleteTestimonial} key={`del-${row.id}`} className="cluster">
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
      <h2>Add a quote</h2>
      <form action={saveTestimonial} className="form-grid">
        <label className="field">
          Name
          <input name="name" />
        </label>
        <label className="field">
          Role
          <input name="role" />
        </label>
        <label className="field">
          Quote
          <textarea name="quote" />
        </label>
        <label className="field">
          Order
          <input name="sortOrder" type="number" defaultValue={rows.length + 1} />
        </label>
        <label className="check">
          <input type="checkbox" name="published" defaultChecked />
          Published
        </label>
        <button className="btn btn-solid" type="submit">
          Add quote
        </button>
      </form>
    </>
  );
}
