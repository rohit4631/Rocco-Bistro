import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { mutateDb } from "@/lib/db";
import type { OrderEnquiry } from "@/lib/types";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await req.json()) as { status?: OrderEnquiry["status"] };
  if (!body.status) {
    return NextResponse.json({ error: "Status is required" }, { status: 400 });
  }

  const updated = await mutateDb((db) => {
    const idx = db.orders.findIndex((o) => o.id === id);
    if (idx === -1) return null;
    db.orders[idx] = { ...db.orders[idx], status: body.status! };
    return db.orders[idx];
  });

  if (!updated) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json({ order: updated });
}
