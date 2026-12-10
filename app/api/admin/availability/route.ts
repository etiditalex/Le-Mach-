import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-auth";
import { getServiceSupabase } from "@/lib/supabase/service";

export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth instanceof NextResponse) return auth;
  const { data, error } = await getServiceSupabase().from("website_availability").select("online").eq("id", true).single();
  if (error) return NextResponse.json({ error: "Website status could not be loaded." }, { status: 503 });
  return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(req: Request) {
  const auth = await requireAdminApi();
  if (auth instanceof NextResponse) return auth;
  const body = await req.json().catch(() => null);
  if (typeof body?.online !== "boolean") return NextResponse.json({ error: "Choose online or offline." }, { status: 400 });
  const { data, error } = await getServiceSupabase().from("website_availability")
    .update({ online: body.online }).eq("id", true).select("online").single();
  if (error) return NextResponse.json({ error: "Could not save website availability." }, { status: 503 });
  return NextResponse.json(data);
}
