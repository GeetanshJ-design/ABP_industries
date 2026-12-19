import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import {
  getCompanySettings,
  listContactEnquiries,
  listProducts,
  listRfqSubmissions,
} from "@/lib/data-store";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session.authorized) {
    redirect("/admin/login");
  }

  const [products, enquiries, rfqs, settings] = await Promise.all([
    listProducts(),
    listContactEnquiries(),
    listRfqSubmissions(),
    getCompanySettings(),
  ]);

  return (
    <AdminDashboardClient
      initialProducts={products}
      initialEnquiries={enquiries}
      initialRfqs={rfqs}
      initialSettings={settings}
      userEmail={session.userEmail}
      authMode={session.mode}
    />
  );
}
