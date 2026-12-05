import { readSettings } from "@/lib/settings";

export const metadata = { title: "Guide" };

export default async function GuidePage() {
  const settings = await readSettings();
  return (
    <>
      <p className="kicker">Guide</p>
      <h1>How to keep a line on {settings.shelfName}.</h1>
      <div className="prose">
        <p>Open Keep a line. Enter the person name, choose a date that has already arrived, and write one sentence.</p>
        <p>
          Saving queues MONTH_COUNT. The office runs it with the button on the jobs screen, or from the project folder
          with npm run jobs. When monthEnabled is on, the job files how many notes fall in the current calendar month.
          Right now monthEnabled is {settings.monthEnabled ? "on" : "off"}.
        </p>
        <p>The earlier list holds dates before this month. Those lines remain. They are not part of the filed count.</p>
        <p>The CSV is name and date. Use the desk when you need the sentence.</p>
        <p>
          If a sentence contains kill myself, suicide, want to die, or end my life, it is not stored. The page shows
          only: You matter. Contact local emergency services. US 988.
        </p>
      </div>
    </>
  );
}
