import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Kept Line stores: accounts, notes, the month count, and contact messages. The CSV is name and date only.",
};

export default function PrivacyPage() {
  return (
    <div className="page">
      <div className="wrap prose">
        <p className="kicker">Privacy</p>
        <h1>What stays on this shelf.</h1>
        <p>
          An account stores a name, an email, a password hash, an optional phone, an optional address, and whether you
          want a notice when a month is filed. The password is hashed with bcrypt. The session is an httpOnly JWT signed
          with HS256.
        </p>
        <p>
          A note stores the name on the line, the date, and the sentence, plus who kept it. The month filing stores a
          month key, a count, and a short summary. It does not copy the sentences.
        </p>
        <p>
          The CSV export has two columns, name and date. Sentences, emails, phones, and addresses stay off that file.
          Members download their own names and dates. Staff and admins with export permission download every name and
          date on the install.
        </p>
        <p>
          Contact messages store the name, email, subject, and message you send. If the message contains a phrase the
          shelf does not keep, the message is not stored.
        </p>
        <p>
          The database is SQLite on this install. Kept Line does not sell the shelf, does not send email, and does not
          hand the sentences to a live model.
        </p>
      </div>
    </div>
  );
}
