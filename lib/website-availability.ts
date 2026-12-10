let online = true;
let validUntil = 0;
let pending: Promise<boolean> | undefined;

async function readAvailability(url: string, key: string) {
  try {
    const res = await fetch(url + "/rest/v1/website_availability?id=eq.true&select=online", {
      headers: { apikey: key, Authorization: "Bearer " + key },
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    });
    if (res.ok) {
      const rows = await res.json();
      if (typeof rows[0]?.online === "boolean") online = rows[0].online;
    }
  } catch {
    // Retain the last known state when the settings store is unreachable.
  } finally {
    validUntil = Date.now() + 10000;
    pending = undefined;
  }
  return online;
}

export function publicWebsiteOnline() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key || Date.now() < validUntil) return Promise.resolve(online);
  return pending ??= readAvailability(url, key);
}
