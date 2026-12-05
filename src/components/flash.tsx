export function Flash({
  saved,
  error,
  processed,
  completed,
  failed,
  ok = "Saved.",
}: {
  saved?: string;
  error?: string;
  processed?: string;
  completed?: string;
  failed?: string;
  ok?: string;
}) {
  if (error === "confirm") return <p className="banner bad" role="alert">Tick the confirm box before removing a record.</p>;
  if (error === "self") return <p className="banner bad" role="alert">You cannot remove the account you are signed in with.</p>;
  if (error === "last-admin") return <p className="banner bad" role="alert">Keep at least one active admin account.</p>;
  if (error === "description") return <p className="banner bad" role="alert">Write a longer role description.</p>;
  if (error === "admin-lock") return <p className="banner bad" role="alert">The admin role keeps user deletion and role editing.</p>;
  if (error === "staff-lock") return <p className="banner bad" role="alert">Staff cannot hold role editing or user deletion.</p>;
  if (error === "fields") return <p className="banner bad" role="alert">Check the fields and try again.</p>;
  if (error === "email") return <p className="banner bad" role="alert">Enter a valid support email.</p>;
  if (saved === "queued") return <p className="banner" role="status">A month count is already waiting in the queue.</p>;
  if (saved && processed) {
    return (
      <p className="banner" role="status">
        Processed {processed}. Completed {completed || "0"}. Failed {failed || "0"}.
      </p>
    );
  }
  if (saved) return <p className="banner" role="status">{ok}</p>;
  return null;
}
