import { NoteForm } from "@/components/forms";
import { todayYmd } from "@/lib/month";
import { requireUser } from "@/server/session";

export const metadata = { title: "Keep a line" };

export default async function NewNotePage() {
  await requireUser();
  return (
    <>
      <p className="kicker">New line</p>
      <h1>Keep a name, a date, and one sentence.</h1>
      <NoteForm desk="desk" maxDate={todayYmd()} cancelHref="/notes" notedOn={todayYmd()} />
    </>
  );
}
