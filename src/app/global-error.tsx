"use client";

export default function GlobalError({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          fontFamily: "sans-serif",
          background: "#f6f4ef",
          color: "#12141a",
        }}
      >
        <div style={{ textAlign: "center", padding: 24 }}>
          <h2>PropIT Intelligence could not load</h2>
          <p>Reload the desk to restore the Hyderabad market view.</p>
          <button type="button" onClick={() => retry()}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
