import Link from "next/link";
import { logout } from "@/server/auth-actions";
import { ThemeToggle } from "@/components/theme-toggle";
import type { SessionUser } from "@/lib/types";
import { roleLabel } from "@/lib/format";

const SITE = [
  ["/about", "About"],
  ["/the-line", "The line"],
  ["/filing", "Month count"],
  ["/pricing", "Pricing"],
  ["/blog", "Journal"],
  ["/faq", "FAQ"],
];

export function SiteShell({ user, children }: { user: SessionUser | null; children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-bar">
        <div className="bar-inner">
          <Link className="brand" href="/">
            <strong>Kept Line</strong>
            <span>Stone shelf</span>
          </Link>
          <nav className="nav" aria-label="Primary">
            {SITE.map(([href, label]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="bar-actions">
            <ThemeToggle />
            {user ? (
              <Link className="btn btn-solid" href="/dashboard">
                Desk
              </Link>
            ) : (
              <Link className="btn btn-solid" href="/login">
                Sign in
              </Link>
            )}
          </div>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <strong className="serif">Kept Line</strong>
            <p className="muted">A name, a date, and one sentence.</p>
            <p className="muted">Made by Imran Ahmed · me@imrandev.bd</p>
          </div>
          <div className="footer-links">
            <Link href="/how-it-works">How it works</Link>
            <Link href="/features">Features</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/accessibility">Accessibility</Link>
            <Link href="/register">Register</Link>
          </div>
        </div>
      </footer>
    </>
  );
}

const DESK = [
  ["/dashboard", "Desk"],
  ["/notes", "Lines"],
  ["/notes/new", "Keep a line"],
  ["/month", "This month"],
  ["/earlier", "Earlier"],
  ["/export", "Export"],
  ["/guide", "Guide"],
  ["/notifications", "Notices"],
  ["/profile", "Profile"],
  ["/settings", "Settings"],
];

export function DeskShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-bar">
        <div className="bar-inner">
          <Link className="brand" href="/dashboard">
            <strong>Kept Line</strong>
            <span>{user.name} · {roleLabel(user.role)}</span>
          </Link>
          <div className="bar-actions">
            <ThemeToggle />
            <Link className="btn btn-ghost" href="/">
              Site
            </Link>
            {user.role === "ADMIN" || user.role === "STAFF" ? (
              <Link className="btn btn-ghost" href="/admin">
                Office
              </Link>
            ) : null}
            <form action={logout}>
              <button className="btn btn-solid" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main id="main" className="page">
        <div className="wrap desk">
          <nav className="side" aria-label="Desk">
            {DESK.map(([href, label]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="stack-lg">{children}</div>
        </div>
      </main>
    </>
  );
}

const OFFICE = [
  ["/admin", "Overview"],
  ["/admin/notes", "Lines"],
  ["/admin/filing", "Filing"],
  ["/admin/users", "People"],
  ["/admin/roles", "Roles"],
  ["/admin/permissions", "Permissions"],
  ["/admin/jobs", "Jobs"],
  ["/admin/audit", "Audit"],
  ["/admin/settings", "Settings"],
  ["/admin/blog", "Journal"],
  ["/admin/contacts", "Messages"],
  ["/admin/notifications", "Notices"],
  ["/admin/testimonials", "Quotes"],
  ["/admin/pricing", "Plans"],
  ["/admin/media", "Media"],
];

export function AdminShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-bar">
        <div className="bar-inner">
          <Link className="brand" href="/admin">
            <strong>Kept Line</strong>
            <span>Office · {roleLabel(user.role)}</span>
          </Link>
          <div className="bar-actions">
            <ThemeToggle />
            <Link className="btn btn-ghost" href="/dashboard">
              Desk
            </Link>
            <form action={logout}>
              <button className="btn btn-solid" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main id="main" className="page">
        <div className="wrap desk">
          <nav className="side" aria-label="Office">
            {OFFICE.map(([href, label]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="stack-lg">{children}</div>
        </div>
      </main>
    </>
  );
}
