"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="page">
      <div className="wrap stack">
        <p className="kicker">Interrupted</p>
        <h1>This page could not be shown.</h1>
        <p className="lede">The shelf hit a problem while opening this screen. Try it again, or go back to the front.</p>
        <div className="cluster">
          <button className="btn btn-solid" type="button" onClick={() => reset()}>
            Try again
          </button>
          <Link className="btn btn-ghost" href="/">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
