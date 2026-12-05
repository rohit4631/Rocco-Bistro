import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { mutateDb, readDb } from "@/lib/db";
import type { CustomerEnquiry } from "@/lib/types";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = await readDb();
  return NextResponse.json({ enquiries: db.enquiries });
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<CustomerEnquiry>;
  if (!body.name?.trim() || !body.message?.trim()) {
    return NextResponse.json(
      { error: "Name and message are required" },
      { status: 400 }
    );
  }

  const created = await mutateDb((db) => {
    const enquiry: CustomerEnquiry = {
      id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
      type: body.type === "feedback" ? "feedback" : "enquiry",
      name: body.name!.trim(),
      phone: body.phone?.trim() || undefined,
      email: body.email?.trim() || undefined,
      rating:
        typeof body.rating === "number"
          ? Math.max(1, Math.min(5, Math.round(body.rating)))
          : undefined,
      message: body.message!.trim(),
      status: "New",
      createdAt: new Date().toISOString(),
    };
    db.enquiries.unshift(enquiry);
    return enquiry;
  });

  return NextResponse.json({ enquiry: created }, { status: 201 });
}
