import type { Metadata } from "next";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Kept Line plans are written prices for the shelf. There is no checkout on this install.",
};

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="page">
      <div className="wrap stack-lg">
        <div className="prose">
          <p className="kicker">Pricing</p>
          <h1>Written plans. No checkout.</h1>
          <p>
            These prices describe how a household or an office might keep the shelf. This install does not take a card,
            start a subscription, or send an invoice.
          </p>
        </div>
        <div className="grid-3">
          {plans.map((plan) => (
            <article className="card stack" key={plan.id}>
              <h2>{plan.name}</h2>
              <p className="serif" style={{ fontSize: "2rem", margin: 0 }}>
                {plan.price} <span className="muted" style={{ fontSize: "1rem" }}>{plan.period}</span>
              </p>
              <p>{plan.description}</p>
              <ul>
                {plan.features.split("\n").filter(Boolean).map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
