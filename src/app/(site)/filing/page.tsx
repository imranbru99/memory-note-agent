import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Month count",
  description: "MONTH_COUNT files how many Kept Line notes fall in the current calendar month when monthEnabled is on.",
};

export default function FilingPage() {
  return (
    <div className="page">
      <div className="wrap prose">
        <p className="kicker">MONTH_COUNT</p>
        <h1>The job files a count, not a story.</h1>
        <p>
          MONTH_COUNT looks at the calendar month that is open today. It counts notes whose date falls in that month and
          writes the number onto the month filing. A note from the previous month remains on the earlier list and does
          not change the filed count.
        </p>
        <p>
          monthEnabled is the office flag. When the flag is on, the job files the count. When the flag is off, the job
          records a skip and leaves the stored count unchanged. Turning the flag off is useful while you correct dates
          and do not want the queue to rewrite the number until you say so.
        </p>
        <p>
          You can run the queue from the office button or with npm run jobs. Both paths call the same worker. A waiting
          row has not been filed yet. A completed row stores the sentence the worker returned, such as Filed count 3 for
          the month key.
        </p>
        <p>The seed shelf keeps three notes in the current month and one note in the previous month, so the filed count is 3.</p>
      </div>
    </div>
  );
}
