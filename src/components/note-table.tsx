import Link from "next/link";
import { ThinDate } from "@/components/date-chip";
import type { NoteListItem } from "@/lib/types";

export function NoteTable({
  notes,
  hrefBase,
  showKeeper = false,
}: {
  notes: NoteListItem[];
  hrefBase: string;
  showKeeper?: boolean;
}) {
  if (!notes.length) return <p className="muted">No lines on this list.</p>;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Name</th>
            {showKeeper ? <th>Kept by</th> : null}
            <th>Sentence</th>
          </tr>
        </thead>
        <tbody>
          {notes.map((note) => (
            <tr key={note.id}>
              <td>
                <ThinDate value={note.notedOn} />
              </td>
              <td>
                <Link href={`${hrefBase}/${note.id}`}>{note.personName}</Link>
              </td>
              {showKeeper ? <td>{note.keeper}</td> : null}
              <td>{note.sentence}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
