import { getServiceSupabase } from "@/lib/supabase/service";
import { publicJson } from "@/lib/public-json";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const runtime = "nodejs";

/** Single snippet by slug, for public pages (e.g. ?slug=tagline_home) */
export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("slug");
  if (!slug) {
    return publicJson({ error: "slug query required" }, { status: 400 });
  }

  try {
    const sb = getServiceSupabase();
    const { data, error } = await sb
      .from("site_content")
      .select("slug, title, body, updated_at")
      .eq("slug", slug)
      .maybeSingle();

    if (error) {
      if (error.message.includes("does not exist") || error.code === "42P01") {
        return publicJson({ error: "Content table not migrated" }, { status: 503 });
      }
      return publicJson({ error: error.message }, { status: 500 });
    }
    if (!data) return publicJson({ error: "Not found" }, { status: 404 });
    return publicJson(data);
  } catch (e) {
    console.error(e);
    return publicJson({ error: "Unavailable" }, { status: 503 });
  }
}
