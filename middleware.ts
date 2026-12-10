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
  main { max-width: 44rem; margin: clamp(3rem,16vh,10rem) auto 3rem; padding: 0 2rem }
  .status { display: inline-block; border: 2px solid #9aa0a6; border-radius: .5rem; padding: .25rem .65rem; font-weight: 600 }
  h1 { margin: 2.5rem 0 .65rem; color: #e8eaed; font-size: clamp(1.6rem,4vw,2rem); line-height: 1.2 }
  p { margin: 0 }
  a { display: inline-block; margin-top: 2.5rem; border-radius: 2rem; padding: .55rem 1.4rem; background: #a8c7fa; color: #102742; text-decoration: none; font-weight: 600 }
  a:focus-visible { outline: 3px solid white; outline-offset: 4px }
</style></head><body><main>
  <span class="status">HTTP 503</span>
  <h1>This site can’t be reached</h1>
  <p>The website is currently offline. Try again later.</p>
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
