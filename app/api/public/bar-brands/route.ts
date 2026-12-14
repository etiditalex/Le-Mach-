import { fetchAllBarBrands } from "@/lib/repositories/bar-brands";
import { publicJson } from "@/lib/public-json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const brands = await fetchAllBarBrands();
    return publicJson({ brands });
  } catch (e) {
    console.error(e);
    return publicJson({ error: "Bar brands unavailable", brands: [] }, { status: 503 });
  }
}
