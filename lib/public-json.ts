import { NextResponse } from "next/server";

/** Public GET payloads must not sit in the Next.js or CDN cache after an admin save. */
export const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

export function publicJson(data: unknown, init?: { status?: number }) {
  return NextResponse.json(data, {
    status: init?.status,
    headers: NO_STORE_HEADERS,
  });
}
