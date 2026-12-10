import type { Metadata } from "next";

import { PostEditor } from "@/components/admin/PostEditor";
import { SetupNotice } from "@/components/admin/SetupNotice";
import { requireAdmin } from "@/lib/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "עדכון חדש" };

export default async function NewPostPage() {
  if (!isSupabaseConfigured()) return <SetupNotice />;
  await requireAdmin();
  return (
    <>
      <h1 className="mb-8 text-3xl font-bold">עדכון חדש</h1>
      <PostEditor />
    </>
  );
}
