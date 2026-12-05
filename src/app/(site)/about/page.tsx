import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Kept Line began as a paper shelf: one name, a thin black date, and one sentence under a warm stone light.",
};

export default function AboutPage() {
  return (
    <div className="page">
      <div className="wrap prose">
        <p className="kicker">About</p>
        <h1>The shelf that stops at one sentence.</h1>
        <p>
          Lila Hart kept a paper shelf on Stone Street. Each card had a name, a thin black date, and one sentence. Longer
          notes wandered. A single sentence stayed true enough to read a month later.
        </p>
        <p>
          Kept Line is that shelf as software. Naomi Pell keeps lines about people she knows. Tomas Reed runs the office
          queue. The MONTH_COUNT job files how many notes fall in the current calendar month. It does not explain the
          sentences. It counts them.
        </p>
        <p>
          The palette stays warm stone. Titles are serif. Dates stay thin and black, even when the room is in night
          stone. Dark and light are a toggle, not a different product.
        </p>
        <p>
          Staff can tend accounts, the journal, and the job queue. Staff cannot edit roles and cannot delete users.
          Those two actions stay with an admin, and the server actions refuse them for a staff session.
        </p>
        <p>There is no checkout, no email delivery, no file upload, and no live model. The shelf is the record.</p>
      </div>
    </div>
  );
}
