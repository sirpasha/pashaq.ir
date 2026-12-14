import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, adminToken } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const token = await adminToken();
  const jar = await cookies();

  if (!token || jar.get(ADMIN_COOKIE)?.value !== token) {
    redirect("/login");
  }

  return <div className="min-h-dvh bg-surface">{children}</div>;
}
