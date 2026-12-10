import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/admin/LoginForm";
import { SetupNotice } from "@/components/admin/SetupNotice";
import { getAdminSession } from "@/lib/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "כניסה" };

export default async function AdminLoginPage() {
  if (!isSupabaseConfigured()) return <SetupNotice />;

  const { isAdmin } = await getAdminSession();
  if (isAdmin) redirect("/admin");

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-3xl font-bold">כניסה לניהול</h1>
      <p className="mt-2 text-muted">אזור זה מיועד לניהול האתר בלבד.</p>
      <div className="mt-8 rounded-[var(--radius-card)] border border-line bg-white p-6">
        <LoginForm />
      </div>
    </div>
  );
}
