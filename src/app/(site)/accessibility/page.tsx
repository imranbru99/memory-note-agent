import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Kept Line uses a skip link, labeled fields, a theme toggle, and a thin black date with strong contrast on stone.",
};

export default function AccessibilityPage() {
  return (
    <div className="page">
      <div className="wrap prose">
        <p className="kicker">Accessibility</p>
        <h1>Stone that can be read.</h1>
        <p>
          A skip link jumps to the main content. Forms use visible labels. Buttons keep a visible focus ring. The theme
          toggle switches between day stone and night stone and remembers the choice on this browser.
        </p>
        <p>
          The date is set in a thin serif on a light stone chip, in black, with a one-pixel rule underneath. That chip
          stays light in both themes so the date remains black and readable.
        </p>
        <p>
          Tables scroll sideways on a narrow screen instead of squeezing the date off the page. The three lines shown
          when a sentence is not stored are text, not an image.
        </p>
        <p>If a screen blocks you, write to desk@keptline.test and name the page.</p>
      </div>
    </div>
  );
}
