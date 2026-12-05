import type { Metadata } from "next";
import { ContactForm } from "@/components/forms";
import { Flash } from "@/components/flash";
import { one } from "@/lib/format";
import { publicBrand } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to the Kept Line office at desk@keptline.test, or send a message from this page.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const brand = await publicBrand();
  return (
    <div className="page">
      <div className="wrap grid-2">
        <div className="stack">
          <p className="kicker">Contact</p>
          <h1>Write to the office.</h1>
          <Flash saved={one(query.saved)} ok="The office has the message." />
          <p className="lede">
            {brand.supportEmail} reads messages for {brand.companyName}. The shelf sits at 8 Stone Street. The maker of
            this install is Imran Ahmed, me@imrandev.bd.
          </p>
          <ContactForm />
        </div>
        <aside className="card stack">
          <h2>What to send</h2>
          <p>Questions about a filed count, a role, or a line that will not save.</p>
          <p>The office does not take payment on this page and does not upload files.</p>
        </aside>
      </div>
    </div>
  );
}
