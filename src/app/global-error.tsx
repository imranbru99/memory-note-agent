"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#f3eee6", color: "#1a1612", fontFamily: "Georgia, serif" }}>
        <main id="main" style={{ width: "min(36rem, calc(100% - 2rem))", margin: "4rem auto" }}>
          <h1>Kept Line hit a snag.</h1>
          <p>The whole shelf failed to render. Try again.</p>
          <button type="button" onClick={() => reset()}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
