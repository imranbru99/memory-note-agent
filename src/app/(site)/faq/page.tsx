import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about Kept Line notes, MONTH_COUNT, monthEnabled, the CSV, and lines that are not stored.",
};

const FAQ = [
  ["What is a note?", "A name, a date, and one sentence. That is the whole record."],
  ["What does MONTH_COUNT file?", "How many notes fall in the current calendar month. The filed count on the seed shelf is 3."],
  ["What is monthEnabled?", "An office flag. On, the job writes the count. Off, the job skips and leaves the stored count as it was."],
  ["Does last month change the count?", "No. A note dated in the previous month stays on the earlier list and is left out of the current filing."],
  ["Who can delete a user?", "An admin. Staff cannot delete users, and the server action refuses the attempt."],
  ["Who can edit roles?", "An admin. Staff cannot edit roles, even if the form is posted by hand."],
  ["What is in the CSV?", "Two columns: name and date. The sentence is not exported."],
  ["Can I keep two sentences?", "No. The form asks for one ending mark and refuses another."],
  [
    "What if the sentence asks to die?",
    "If it contains kill myself, suicide, want to die, or end my life, Kept Line does not store it. The page shows only: You matter. Contact local emergency services. US 988.",
  ],
];

export default function FaqPage() {
  return (
    <div className="page">
      <div className="wrap stack-lg">
        <div>
          <p className="kicker">FAQ</p>
          <h1>Short answers.</h1>
        </div>
        <div className="stack">
          {FAQ.map(([question, answer]) => (
            <article className="card" key={question}>
              <h2>{question}</h2>
              <p>{answer}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
