import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { mutateDb, readDb } from "@/lib/db";
import type { MenuCategory } from "@/lib/types";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({
    categories: db.categories.sort((a, b) => a.sortOrder - b.sortOrder),
  });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await req.json()) as { name?: string; description?: string };
  if (!body.name?.trim()) {
    return NextResponse.json({ error: "Category name is required" }, { status: 400 });
  }

  const created = await mutateDb((db) => {
    const name = body.name!.trim();
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const maxOrder = db.categories.reduce((max, c) => Math.max(max, c.sortOrder), 0);

    const cat: MenuCategory = {
      id: `cat-${slug}-${Date.now().toString(36)}`,
      name,
      slug,
      description: body.description?.trim() || "Curated dishes prepared fresh to order.",
      sortOrder: maxOrder + 1,
    };
    db.categories.push(cat);
    return cat;
  });

  return NextResponse.json({ category: created }, { status: 201 });
}
