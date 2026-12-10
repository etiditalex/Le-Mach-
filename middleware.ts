import { type NextRequest, NextResponse } from "next/server";
import { publicWebsiteOnline } from "@/lib/website-availability";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  const api = path.startsWith("/api/");
  const exempt = path === "/admin" || path.startsWith("/admin/") ||
    path === "/admin-login" || path === "/login" || path.startsWith("/api/admin/") ||
    path === "/api/daraja/callback" || path === "/api/webhooks/mpesa" || path.startsWith("/api/webhooks/mpesa/");

  if (!exempt && !(await publicWebsiteOnline())) {
    const headers = { "Cache-Control": "no-store", "Retry-After": "300" };
    if (api) return NextResponse.json({ error: "Service unavailable" }, { status: 503, headers });
    return new NextResponse(
      '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Service unavailable</title><main style="max-width:38rem;margin:20vh auto;padding:1rem;font-family:system-ui"><h1>Website unavailable</h1><p>This website is currently offline. Please try again later.</p></main></html>',
      { status: 503, headers: { ...headers, "Content-Type": "text/html; charset=utf-8" } }
    );
  }
  if (api) return NextResponse.next();
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
