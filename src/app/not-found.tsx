import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="page">
      <div className="wrap stack">
        <p className="kicker">Missing</p>
        <h1>That page is not on the shelf.</h1>
        <p className="lede">The address does not match a public page, a desk, or an office screen.</p>
        <Link className="btn btn-solid" href="/">
          Return home
        </Link>
      </div>
    </main>
  );
}
