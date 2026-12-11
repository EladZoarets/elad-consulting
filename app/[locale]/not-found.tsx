import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 pt-24 text-center">
      <p className="font-mono text-label text-agent" dir="ltr">
        404
      </p>
      <h1 className="font-display text-h2 text-fg">Page not found</h1>
      <p className="text-lg text-muted" dir="rtl" lang="he">
        העמוד לא נמצא
      </p>
      <div className="flex items-center gap-3">
        <Link href="/he" className="inline-flex min-h-11 items-center rounded-md bg-human-fill px-5 text-sm font-semibold text-on-human">
          עברית
        </Link>
        <Link href="/en" className="inline-flex min-h-11 items-center rounded-md border border-line-strong px-5 text-sm font-semibold text-fg">
          English
        </Link>
      </div>
    </main>
  );
}
