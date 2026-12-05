import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deletePlan, savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Plans" };

export default async function PricingAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <p className="kicker">Plans</p>
      <h1>Written prices. No checkout.</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} ok="Plans updated." />
      {plans.map((plan) => (
        <form action={savePlan} className="card form-grid" key={plan.id}>
          <input type="hidden" name="id" value={plan.id} />
          <label className="field">
            Name
            <input name="name" defaultValue={plan.name} />
          </label>
          <label className="field">
            Price
            <input name="price" defaultValue={plan.price} />
          </label>
          <label className="field">
            Period
            <input name="period" defaultValue={plan.period} />
          </label>
          <label className="field">
            Description
            <textarea name="description" defaultValue={plan.description} />
          </label>
          <label className="field">
            Features, one per line
            <textarea name="features" defaultValue={plan.features} />
          </label>
          <label className="field">
            Order
            <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} />
            Highlight
          </label>
          <button className="btn btn-solid" type="submit">
            Save plan
          </button>
        </form>
      ))}
      {plans.map((plan) => (
        <form action={deletePlan} key={`del-${plan.id}`} className="cluster">
          <input type="hidden" name="id" value={plan.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Remove {plan.name}
          </label>
          <button className="btn btn-danger" type="submit">
            Remove
          </button>
        </form>
      ))}
      <h2>Add a plan</h2>
      <form action={savePlan} className="form-grid">
        <label className="field">
          Name
          <input name="name" />
        </label>
        <label className="field">
          Price
          <input name="price" />
        </label>
        <label className="field">
          Period
          <input name="period" defaultValue="per month" />
        </label>
        <label className="field">
          Description
          <textarea name="description" />
        </label>
        <label className="field">
          Features, one per line
          <textarea name="features" />
        </label>
        <label className="field">
          Order
          <input name="sortOrder" type="number" defaultValue={plans.length + 1} />
        </label>
        <button className="btn btn-solid" type="submit">
          Add plan
        </button>
      </form>
    </>
  );
}
