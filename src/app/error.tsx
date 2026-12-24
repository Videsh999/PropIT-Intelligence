"use client";

import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="rounded-2xl border border-line bg-elevated px-5 py-10 text-center">
      <h2 className="font-serif text-2xl tracking-tight">Something went wrong</h2>
      <p className="mt-2 text-sm text-inksoft">
        The Hyderabad desk hit an unexpected error. Retry to restore this view.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-4 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-bg"
      >
        Try again
      </button>
    </div>
  );
}
