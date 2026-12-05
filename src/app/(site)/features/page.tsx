import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features",
  description: "Kept Line features: one-sentence notes, month filing, roles, a name-and-date CSV, a journal, and a dark or light stone theme.",
};

const FEATURES = [
  ["One-sentence notes", "Each record is a name, a date, and one sentence. The form refuses a second sentence."],
  ["Month filing", "MONTH_COUNT writes how many notes fall in the current calendar month."],
  ["monthEnabled", "The flag lets the office pause filing without deleting the last count."],
  ["Roles", "ADMIN, STAFF, and USER. Staff cannot edit roles or delete users."],
  ["Name and date CSV", "The download has two columns: name and date. The sentence is not in the file."],
  ["Journal", "A real journal of essays about the shelf, the count, and the CSV."],
  ["Stone themes", "Day stone and night stone. Titles stay serif. The date chip stays thin and black."],
  ["Notices", "People who ask for them hear when a month they appear in is filed."],
];

export default function FeaturesPage() {
  return (
    <div className="page">
      <div className="wrap stack-lg">
        <div>
          <p className="kicker">Features</p>
          <h1>A small shelf, fully kept.</h1>
          <p className="lede">Everything on the install serves the line or the count. Nothing here takes a payment or sends mail.</p>
        </div>
        <div className="grid-2">
          {FEATURES.map(([title, body]) => (
            <article className="card" key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
