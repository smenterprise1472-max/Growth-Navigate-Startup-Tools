import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found — Growth Navigate Startup Tools" },
  description:
    "The page you requested could not be found. Browse the Growth Navigate directory of 150 startup tools, 50 US business methods and the live stack calculator.",
  robots: { index: false, follow: false },
  alternates: { canonical: undefined },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-50 px-6 text-center">
      <span className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
        404 · Page not found
      </span>
      <h1 className="max-w-md text-3xl font-extrabold tracking-tight text-slate-900">
        This page took a wrong turn.
      </h1>
      <p className="max-w-md text-sm text-slate-600">
        The Growth Navigate directory of 150 startup tools, 50 US business methods
        and the live stack calculator is one click away.
      </p>
      <a
        href="/"
        className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"
      >
        Back to the directory
      </a>
    </main>
  );
}
