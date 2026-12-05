import type { Metadata } from "next";
import { getAdminSession } from "@/lib/auth";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner Admin Dashboard | The Rocco Bistro & Bar",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  return (
    <AdminDashboardClient
      initialAuthenticated={Boolean(session)}
      initialUserEmail={session?.email}
    />
  );
}
