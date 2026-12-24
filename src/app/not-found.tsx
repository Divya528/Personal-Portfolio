import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-screen place-items-center bg-paper px-6 text-center">
      <div>
        <p className="eyebrow text-muted">404</p>
        <h1 className="mt-3 text-3xl font-bold text-ink">This page does not exist</h1>
        <p className="mt-3 text-muted">The address may be mistyped, or the page may have moved.</p>
        {/* A plain link on purpose: the home page is the whole site, so a full load is fine. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="btn btn-primary mt-7">
          Back to the portfolio
        </a>
      </div>
    </main>
  );
}
