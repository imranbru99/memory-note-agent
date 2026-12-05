import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Kept Line shelf: one sentence, a filed month count, and office roles.",
};

export default function TermsPage() {
  return (
    <div className="page">
      <div className="wrap prose">
        <p className="kicker">Terms</p>
        <h1>Use of the shelf.</h1>
        <p>
          Kept Line is a record of names, dates, and single sentences, plus a count of how many notes fall in the
          current calendar month. You keep lines you have a reason to keep. You do not use the shelf to store a sentence
          the product refuses.
        </p>
        <p>
          Accounts are ADMIN, STAFF, or USER. Staff may run the office. Staff may not edit roles and may not delete
          users. An attempt from a staff session is refused by the server action.
        </p>
        <p>
          Plans on the pricing page are descriptions. This install has no checkout. You are not billed by using the
          desk.
        </p>
        <p>
          The filed count is a number produced by MONTH_COUNT. It is not advice. You can correct a line, and the next
          job will file the count again when monthEnabled is on.
        </p>
      </div>
    </div>
  );
}
