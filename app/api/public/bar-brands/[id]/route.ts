import { getServiceSupabase } from "@/lib/supabase/service";
import { publicJson } from "@/lib/public-json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const sb = getServiceSupabase();
  const { data, error } = await sb
    .from("bar_brands")
    .select("id, name, description, category, price, image_url, sort_order")
    .eq("id", params.id)
    .maybeSingle();

  if (error) {
    return publicJson({ error: error.message }, { status: 400 });
  }
  if (!data) {
    return publicJson({ error: "Brand not found" }, { status: 404 });
  }

  const row = data as {
    id: string;
    name: string;
    description: string;
    category: string | null;
    price: number;
    image_url: string;
    sort_order: number;
  };

  return publicJson({
    brand: {
      id: row.id,
      name: row.name,
      description: row.description ?? "",
      category: row.category ?? "wines",
      price: row.price,
      imageUrl: row.image_url,
      sortOrder: row.sort_order,
    },
  });
}
