import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { mutateDb } from "@/lib/db";
import type { ReservationEnquiry } from "@/lib/types";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await req.json()) as { status?: ReservationEnquiry["status"] };
  if (!body.status) {
    return NextResponse.json({ error: "Status is required" }, { status: 400 });
  }

  const updated = await mutateDb((db) => {
    const idx = db.reservations.findIndex((r) => r.id === id);
    if (idx === -1) return null;
    db.reservations[idx] = { ...db.reservations[idx], status: body.status! };
    return db.reservations[idx];
  });

  if (!updated) {
    return NextResponse.json({ error: "Reservation not found" }, { status: 404 });
  }

  return NextResponse.json({ reservation: updated });
}
