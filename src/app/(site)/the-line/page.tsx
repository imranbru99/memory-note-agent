import type { Metadata } from "next";
import { ThinDate } from "@/components/date-chip";

export const metadata: Metadata = {
  title: "The line",
  description: "A Kept Line note is a person name, a calendar date, and exactly one sentence.",
};

export default function TheLinePage() {
  return (
    <div className="page">
      <div className="wrap grid-2">
        <div className="prose">
          <p className="kicker">The line</p>
          <h1>What a note is allowed to hold.</h1>
          <p>Name: the person the sentence is about. Letters, spaces, apostrophes, and hyphens. Two to eighty characters.</p>
          <p>Date: a real calendar day, written as a thin black date. Today is allowed. Tomorrow is not.</p>
          <p>
            Sentence: eight to two hundred forty characters, one line, and a single ending mark. A second period, question
            mark, or exclamation mark is refused.
          </p>
          <p>
            The CSV download carries the name and the date only. The sentence stays on the desk, where the person who
            kept it can read it.
          </p>
        </div>
        <article className="note-card stack">
          <ThinDate value="2026-12-01" />
          <h2>Mara Ellison</h2>
          <p>She left the blue mug on the windowsill after breakfast.</p>
        </article>
      </div>
    </div>
  );
}
