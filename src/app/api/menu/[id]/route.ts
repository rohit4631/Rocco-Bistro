import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { mutateDb } from "@/lib/db";
import type { MenuItem } from "@/lib/types";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await req.json()) as Partial<MenuItem>;

  const updated = await mutateDb((db) => {
    const index = db.menuItems.findIndex((item) => item.id === id);
    if (index === -1) return null;

    const existing = db.menuItems[index];
    let categoryId = existing.categoryId;
    let categoryName = existing.categoryName;

    if (body.categoryId && body.categoryId !== existing.categoryId) {
      const cat = db.categories.find((c) => c.id === body.categoryId);
      if (cat) {
        categoryId = cat.id;
        categoryName = cat.name;
      }
    }

    const nextPrice =
      body.price === null
        ? null
        : typeof body.price === "number" && !Number.isNaN(body.price) && body.price > 0
          ? Math.round(body.price)
          : existing.price;

    const nextItem: MenuItem = {
      ...existing,
      ...body,
      id: existing.id,
      categoryId,
      categoryName,
      price: nextPrice,
      updatedAt: new Date().toISOString(),
    };

    db.menuItems[index] = nextItem;
    return nextItem;
  });

  if (!updated) {
    return NextResponse.json({ error: "Dish not found" }, { status: 404 });
  }

  return NextResponse.json({ item: updated });
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const deleted = await mutateDb((db) => {
    const prevLen = db.menuItems.length;
    db.menuItems = db.menuItems.filter((item) => item.id !== id);
    return db.menuItems.length < prevLen;
  });

  if (!deleted) {
    return NextResponse.json({ error: "Dish not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
