import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { mutateDb, readDb } from "@/lib/db";
import type { OrderEnquiry } from "@/lib/types";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = await readDb();
  return NextResponse.json({ orders: db.orders });
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<OrderEnquiry>;
  if (!body.customerName?.trim() || !body.phone?.trim() || !body.items?.length) {
    return NextResponse.json(
      { error: "Name, phone number, and at least one menu item are required" },
      { status: 400 }
    );
  }

  const created = await mutateDb((db) => {
    let subtotal = 0;
    let hasPriced = false;
    let hasUnpricedItems = false;

    const normalizedItems = body.items!.map((cartRow) => {
      const dbItem = db.menuItems.find((m) => m.id === cartRow.id);
      const price = dbItem ? dbItem.price : cartRow.price ?? null;
      const qty = Math.max(1, Math.min(50, Number(cartRow.quantity) || 1));
      if (price !== null) {
        subtotal += price * qty;
        hasPriced = true;
      } else {
        hasUnpricedItems = true;
      }
      return {
        id: cartRow.id,
        name: dbItem ? dbItem.name : cartRow.name,
        quantity: qty,
        price,
      };
    });

    const order: OrderEnquiry = {
      id: `ORD-${Date.now().toString(36).toUpperCase()}`,
      customerName: body.customerName!.trim(),
      phone: body.phone!.trim(),
      tableNumber: body.tableNumber?.trim() || undefined,
      orderType: body.orderType || "Dine-In (QR)",
      items: normalizedItems,
      estimatedSubtotal: hasPriced ? subtotal : null,
      hasUnpricedItems,
      notes: body.notes?.trim() || undefined,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    db.orders.unshift(order);
    return order;
  });

  return NextResponse.json({ order: created }, { status: 201 });
}
