import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Server error",
  description: "What to do if Kept Line cannot open a page.",
};

export default function ServerErrorPage() {
  return (
    <div className="page">
      <div className="wrap prose">
        <p className="kicker">Server error</p>
        <h1>If a page fails to open.</h1>
        <p>
          Refresh once. If the shelf still cannot render, sign in again and return to the desk. The office log at the
          jobs screen shows whether MONTH_COUNT failed.
        </p>
        <p>Write to desk@keptline.test with the time and the address you opened. Do not send a sentence you meant to keep.</p>
        <p>
          <Link href="/">Return home</Link>
        </p>
      </div>
    </div>
  );
}
