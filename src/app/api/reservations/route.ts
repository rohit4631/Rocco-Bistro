import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { mutateDb, readDb } from "@/lib/db";
import type { ReservationEnquiry } from "@/lib/types";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = await readDb();
  return NextResponse.json({ reservations: db.reservations });
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<ReservationEnquiry>;
  if (!body.guestName?.trim() || !body.phone?.trim() || !body.date || !body.time) {
    return NextResponse.json(
      { error: "Guest name, phone, date, and time are required" },
      { status: 400 }
    );
  }

  const created = await mutateDb((db) => {
    const reservation: ReservationEnquiry = {
      id: `RES-${Date.now().toString(36).toUpperCase()}`,
      guestName: body.guestName!.trim(),
      phone: body.phone!.trim(),
      email: body.email?.trim() || undefined,
      date: body.date!,
      time: body.time!,
      guests: Math.max(1, Math.min(40, Number(body.guests) || 2)),
      seatingPreference: body.seatingPreference || "Indoor Dining",
      specialRequests: body.specialRequests?.trim() || undefined,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    db.reservations.unshift(reservation);
    return reservation;
  });

  return NextResponse.json({ reservation: created }, { status: 201 });
}
