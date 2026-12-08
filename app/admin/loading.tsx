export default function AdminLoading() {
  return (
    <div role="status" className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
      <span className="text-sm text-stone-600">Loading dashboard data…</span>
      <div aria-hidden className="mt-4 h-2 w-1/3 rounded bg-amber-100 motion-safe:animate-pulse" />
    </div>
  );
}
