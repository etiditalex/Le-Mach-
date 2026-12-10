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
      `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Site unavailable</title>
<style>
  :root { color-scheme: dark; font: 16px/1.55 system-ui, sans-serif; background: #202124; color: #bdc1c6 }
  body { margin: 0 }
  main { width: min(47%, 56rem); margin: clamp(4rem,19vh,12rem) auto 3rem }
  .icon { width: 3rem; height: 3rem; color: #a9acb0 }
  h1 { margin: clamp(2rem,7vh,4.5rem) 0 1.3rem; color: #bdc1c6; font-size: clamp(1.65rem,2vw,2.25rem); font-weight: 550; line-height: 1.25 }
  .detail { margin-top: 1.5rem; color: #9aa0a6; font-size: .875rem }
  @media (max-width: 700px) { main { width: auto; margin: 14vh 1.75rem 2rem } }
  p { margin: 0 }
  a { display: inline-block; margin-top: 2.5rem; border-radius: 2rem; padding: .55rem 1.4rem; background: #a8c7fa; color: #102742; text-decoration: none; font-weight: 600 }
  a:focus-visible { outline: 3px solid white; outline-offset: 4px }
</style></head><body><main>
  <svg class="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><rect x="4" y="8" width="40" height="31" rx="4"/><path d="M4 17h40M10 12.5h3m3 0h3M21 27h6"/></svg>
  <h1>This site can’t be reached</h1>
  <p>The website is temporarily unavailable. Try reloading this page in a few minutes.</p>
  <p class="detail">HTTP ERROR 503</p>
  <a href="">Reload</a>
</main></body></html>`,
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
