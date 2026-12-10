"use client";

import { useEffect, useState } from "react";

export default function WebsiteAvailability() {
  const [online, setOnline] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function sync(next?: boolean) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/availability", next === undefined
        ? { cache: "no-store" }
        : { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ online: next }) });
      const data = await res.json();
      if (!res.ok || typeof data.online !== "boolean") throw new Error();
      setOnline(data.online);
    } catch {
      setOnline(null);
      setError("Could not verify website status. Check the connection and retry.");
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => { void sync(); }, []);

  return <section className="flex flex-wrap items-center justify-between gap-4 rounded-lg border bg-white p-5">
    <div><h2 className="text-[20px] font-bold">Public website</h2>
      <p aria-live="polite">{error || (online === null ? "Checking status…" : online ? "Online" : "Offline · Visitors see a service unavailable page")}</p>
    </div>
    <button type="button" disabled={busy} className="rounded-lg border border-primary-dark px-4 py-2 font-semibold text-primary-dark disabled:opacity-50"
      onClick={() => {
        if (online === true && !window.confirm("Take the public website offline? Guests will be unable to browse, book or place orders until you restore it.")) return;
        void sync(online === null ? undefined : !online);
      }}>
      {busy ? "Please wait…" : online === null ? "Check status" : online ? "Take website offline" : "Restore website"}
    </button>
  </section>;
}
