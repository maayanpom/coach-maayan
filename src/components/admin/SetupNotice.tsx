import { AlertCircle } from "lucide-react";

/** Shown in /admin while Supabase isn't configured. */
export function SetupNotice() {
  return (
    <div className="rounded-[var(--radius-card)] border border-dashed border-accent/60 bg-accent-soft/50 p-6 leading-7 text-accent-strong">
      <h1 className="flex items-center gap-2 font-sans text-xl font-bold !text-accent-strong">
        <AlertCircle aria-hidden="true" className="size-5" />
        אזור הניהול עוד לא מחובר
      </h1>
      <p className="mt-3">
        כדי להעלות עדכונים צריך לחבר את האתר ל-Supabase. ההוראות המלאות נמצאות בקובץ README, בחלק &quot;Community feed &amp;
        admin&quot;.
      </p>
    </div>
  );
}
