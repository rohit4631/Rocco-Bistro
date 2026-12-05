import type { Metadata } from "next";
import { readDb } from "@/lib/db";
import { QrMenuClient } from "@/components/QrMenuClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Smart QR Digital Menu | The Rocco Bistro & Bar Sangrur",
  description:
    "Mobile-first digital table menu for The Rocco Bistro & Bar, Sangrur. Browse categories, view photographs, and submit order enquiries.",
};

export default async function QrMenuPage({
  searchParams,
}: {
  searchParams: Promise<{ table?: string }>;
}) {
  const params = await searchParams;
  const db = await readDb();
  const categories = [...db.categories].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <QrMenuClient
      categories={categories}
      items={db.menuItems}
      initialTable={params.table || ""}
    />
  );
}
