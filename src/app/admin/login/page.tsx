import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/env";
import { AdminLoginForm } from "@/components/AdminLoginForm";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session.authorized) {
    redirect("/admin");
  }
  return <AdminLoginForm supabaseConfigured={isSupabaseConfigured()} />;
}
