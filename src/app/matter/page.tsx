import type { Metadata } from "next";
import { MATTER_LINES } from "@/lib/hold";

export const metadata: Metadata = {
  title: "You matter.",
  description: "You matter. Contact local emergency services. US 988.",
  robots: { index: false, follow: false },
};

export default function MatterPage() {
  return (
    <main id="main" className="matter">
      {MATTER_LINES.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </main>
  );
}
