import { fetchAllMenuItems } from "@/lib/repositories/menu";
import { publicJson } from "@/lib/public-json";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const runtime = "nodejs";

export async function GET() {
  try {
    const items = await fetchAllMenuItems();
    return publicJson({ items });
  } catch (e) {
    console.error("public menu", e);
    return publicJson(
      { error: "Menu unavailable. Check Supabase env and migrations." },
      { status: 503 }
    );
  }
}
