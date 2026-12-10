"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { deletePost, setPostStatus } from "@/app/admin/actions";

export function PostRowActions({ id, status }: { id: string; status: "draft" | "published" }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();

  function run(action: () => Promise<{ ok: boolean }>) {
    setFailed(false);
    startTransition(async () => {
      const result = await action().catch(() => ({ ok: false }));
      if (!result.ok) setFailed(true);
      setConfirming(false);
      router.refresh();
    });
  }

  const linkClass = "font-semibold text-forest underline-offset-4 hover:underline disabled:opacity-50";

  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
      <Link href={`/admin/${id}/edit`} className={linkClass}>
        עריכה
      </Link>
      <button
        type="button"
        disabled={pending}
        onClick={() => run(() => setPostStatus(id, status === "published" ? "draft" : "published"))}
        className={linkClass}
      >
        {status === "published" ? "החזרה לטיוטה" : "פרסום"}
      </button>
      {confirming ? (
        <span className="flex items-center gap-3">
          <span className="text-accent-strong">למחוק לצמיתות?</span>
          <button type="button" disabled={pending} onClick={() => run(() => deletePost(id))} className="font-bold text-accent-strong underline">
            כן, למחוק
          </button>
          <button type="button" onClick={() => setConfirming(false)} className="text-muted underline">
            ביטול
          </button>
        </span>
      ) : (
        <button type="button" onClick={() => setConfirming(true)} className="font-semibold text-muted underline-offset-4 hover:text-accent-strong hover:underline">
          מחיקה
        </button>
      )}
      <span role="status" className="text-accent-strong empty:hidden">
        {failed ? "הפעולה נכשלה, נסי שוב." : ""}
      </span>
    </div>
  );
}
