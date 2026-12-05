import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Kept Line keeps a name, a date, and one sentence. It does not counsel. Held sentences are not stored.",
};

export default function DisclaimerPage() {
  return (
    <div className="page">
      <div className="wrap prose">
        <p className="kicker">Disclaimer</p>
        <h1>A shelf, not a service of care.</h1>
        <p>
          Kept Line keeps a name, a date, and one sentence. MONTH_COUNT files a number. Neither one diagnoses, treats,
          or interprets a life.
        </p>
        <p>
          If a sentence contains kill myself, suicide, want to die, or end my life, Kept Line does not store it. The
          page shows only:
        </p>
        <p>You matter.</p>
        <p>Contact local emergency services.</p>
        <p>US 988.</p>
      </div>
    </div>
  );
}
