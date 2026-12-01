"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap section">
      <h1>This page did not load</h1>
      <p className="lede mt-4">Try again. If it keeps happening, telephone the campus on (555) 782-0101.</p>
      <button type="button" onClick={reset} className="btn btn-solid mt-8">Try again</button>
    </div>
  );
}
