import { fetchAllRooms } from "@/lib/repositories/rooms";
import { publicJson } from "@/lib/public-json";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const runtime = "nodejs";

export async function GET() {
  try {
    const rooms = await fetchAllRooms();
    return publicJson({ rooms });
  } catch (e) {
    console.error(e);
    return publicJson({ error: "Rooms unavailable" }, { status: 503 });
  }
}
