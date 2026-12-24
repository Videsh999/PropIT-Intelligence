import Link from "next/link";

export default function NotFound() {
  return (
    <div className="rounded-2xl border border-line bg-elevated px-5 py-10 text-center">
      <h2 className="font-serif text-2xl tracking-tight">Page not found</h2>
      <p className="mt-2 text-sm text-inksoft">
        That desk route does not exist. Return to Hot Topics to continue.
      </p>
      <Link
        href="/"
        className="mt-4 inline-flex rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-bg"
      >
        Back to Hot Topics
      </Link>
    </div>
  );
}
