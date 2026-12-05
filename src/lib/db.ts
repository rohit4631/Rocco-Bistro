import { promises as fs } from "fs";
import path from "path";
import { INITIAL_DB } from "./seed-data";
import { getSupabaseClient, isSupabaseConfigured } from "./supabase";
import type {
  CustomerEnquiry,
  MenuCategory,
  MenuItem,
  OrderEnquiry,
  ReservationEnquiry,
  RoccoDatabase,
} from "./types";

const IS_VERCEL = process.env.VERCEL === "1";
const DB_PATH = IS_VERCEL
  ? path.join("/tmp", "rocco-db.json")
  : path.join(process.cwd(), "data", "rocco-db.json");

let writeQueue: Promise<void> = Promise.resolve();

async function ensureDbFile(): Promise<RoccoDatabase> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as RoccoDatabase;
    if (!parsed.categories || !parsed.menuItems) {
      throw new Error("Invalid DB shape");
    }
    return parsed;
  } catch {
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify(INITIAL_DB, null, 2), "utf8");
    return structuredClone(INITIAL_DB);
  }
}

export async function readDb(): Promise<RoccoDatabase> {
  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const [cats, items, orders, reservations, enquiries] = await Promise.all([
          supabase.from("categories").select("*").order("sortOrder", { ascending: true }),
          supabase.from("menu_items").select("*"),
          supabase.from("orders").select("*").order("createdAt", { ascending: false }),
          supabase.from("reservations").select("*").order("createdAt", { ascending: false }),
          supabase.from("enquiries").select("*").order("createdAt", { ascending: false }),
        ]);

        if (!cats.error && !items.error && cats.data && items.data && cats.data.length > 0) {
          return {
            categories: cats.data as MenuCategory[],
            menuItems: items.data as MenuItem[],
            orders: (orders.data as OrderEnquiry[]) || [],
            reservations: (reservations.data as ReservationEnquiry[]) || [],
            enquiries: (enquiries.data as CustomerEnquiry[]) || [],
          };
        }
      } catch {
        // Fall back to JSON store if Supabase tables aren't provisioned yet
      }
    }
  }

  return ensureDbFile();
}

export async function mutateDb<T>(updater: (db: RoccoDatabase) => T | Promise<T>): Promise<T> {
  let result!: T;
  writeQueue = writeQueue.then(async () => {
    const db = await ensureDbFile();
    result = await updater(db);
    const tmpPath = `${DB_PATH}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(db, null, 2), "utf8");
    await fs.rename(tmpPath, DB_PATH);
  });
  await writeQueue;
  return result;
}
