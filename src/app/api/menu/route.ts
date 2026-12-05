import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { mutateDb, readDb } from "@/lib/db";
import type { MenuItem } from "@/lib/types";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({
    categories: db.categories.sort((a, b) => a.sortOrder - b.sortOrder),
    items: db.menuItems,
  });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Partial<MenuItem>;
    if (!body.name?.trim() || !body.categoryId?.trim()) {
      return NextResponse.json(
        { error: "Dish name and category are required" },
        { status: 400 }
      );
    }

    const created = await mutateDb((db) => {
      const cat = db.categories.find((c) => c.id === body.categoryId);
      if (!cat) {
        throw new Error("Category not found");
      }

      const item: MenuItem = {
        id: `dish-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: body.name!.trim(),
        categoryId: cat.id,
        categoryName: cat.name,
        description: body.description?.trim() || "",
        price:
          typeof body.price === "number" && !Number.isNaN(body.price) && body.price > 0
            ? Math.round(body.price)
            : null,
        dietary: body.dietary === "non-veg" ? "non-veg" : "veg",
        image: body.image?.trim() || "/images/dish-margherita.jpg",
        available: body.available ?? true,
        featured: body.featured ?? false,
        bestseller: body.bestseller ?? false,
        signature: body.signature ?? false,
        spiceLevel: body.spiceLevel || "Medium",
        updatedAt: new Date().toISOString(),
      };

      db.menuItems.unshift(item);
      return item;
    });

    return NextResponse.json({ item: created }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create dish";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
