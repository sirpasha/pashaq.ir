import { Dashboard } from "@/components/admin/dashboard";
import { getSiteData } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const data = await getSiteData();
  return <Dashboard data={data} />;
}
