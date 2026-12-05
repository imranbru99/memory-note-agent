import { longDate } from "@/lib/format";

export function ThinDate({ value }: { value: string }) {
  return (
    <time className="thin-date" dateTime={value}>
      {longDate(value)}
    </time>
  );
}
