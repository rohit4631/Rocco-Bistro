import { readDb } from "@/lib/db";
import { HomePortal } from "@/components/HomePortal";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = await readDb();
  const categories = [...db.categories].sort((a, b) => a.sortOrder - b.sortOrder);

  return <HomePortal initialCategories={categories} initialItems={db.menuItems} />;
}
