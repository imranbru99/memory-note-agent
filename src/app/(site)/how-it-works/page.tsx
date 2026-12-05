import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How it works",
  description: "Keep a name, a date, and one sentence. MONTH_COUNT files the number of notes in the current calendar month.",
};

export default function HowPage() {
  return (
    <div className="page">
      <div className="wrap stack-lg">
        <div className="prose">
          <p className="kicker">How it works</p>
          <h1>Four steps, then a number.</h1>
          <p>The product is small on purpose. A note never grows past a name, a date, and one sentence.</p>
        </div>
        <ol className="grid-2">
          <li className="card">
            <h3>Sign in</h3>
            <p>Members keep their own lines. Staff and admins can see the whole shelf from the office.</p>
          </li>
          <li className="card">
            <h3>Keep a line</h3>
            <p>Write the name, choose a date that is not in the future, and end with one sentence mark.</p>
          </li>
          <li className="card">
            <h3>Queue MONTH_COUNT</h3>
            <p>Saving a line queues the job. The office button and npm run jobs both run due work.</p>
          </li>
          <li className="card">
            <h3>Read the filed count</h3>
            <p>The job writes how many notes fall in the current calendar month. Lines from earlier months stay listed and stay out of that number.</p>
          </li>
        </ol>
        <p>
          <Link href="/filing">Read the filing rule</Link>
        </p>
      </div>
    </div>
  );
}
