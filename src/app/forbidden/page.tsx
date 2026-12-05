import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Closed",
  robots: { index: false, follow: false },
};

export default function ForbiddenPage() {
  return (
    <main id="main" className="page">
      <div className="wrap stack">
        <p className="kicker">Closed</p>
        <h1>This desk does not open for your role.</h1>
        <p className="lede">
          Staff can run the office, but staff cannot edit roles and cannot delete users. Members keep their own lines.
        </p>
        <div className="cluster">
          <Link className="btn btn-solid" href="/dashboard">
            Back to the desk
          </Link>
          <Link className="btn btn-ghost" href="/">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
