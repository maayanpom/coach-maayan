"use client";

import { useId, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, BarChart3, ImagePlus, Loader2, Plus, Trash2, X } from "lucide-react";

import { savePost, type PostInput } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import type { FeedPost } from "@/lib/feed-shared";
import { createClient } from "@/lib/supabase/browser";
import { getPostImageUrl, POST_IMAGES_BUCKET } from "@/lib/supabase/config";
import { cn } from "@/lib/utils";

const MAX_IMAGE_SIDE = 1600;
const MAX_OPTIONS = 6;

type EditorImage = { path: string; url: string; width: number | null; height: number | null; isNewUpload: boolean };
type OptionDraft = { key: string; id?: string; label: string };

/** ISO string → value for <input type="datetime-local"> in the browser's timezone. */
function toLocalInput(iso: string) {
  const date = new Date(iso);
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

async function resizeImage(file: File): Promise<{ blob: Blob; width: number; height: number }> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas unavailable");
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
  if (!blob) throw new Error("encode failed");
  return { blob, width, height };
}

type PostEditorProps = {
  post?: FeedPost & { status: "draft" | "published" };
  /** Total votes on the existing poll, so we can warn before removing options. */
  pollVotes?: number;
};

export function PostEditor({ post, pollVotes = 0 }: PostEditorProps) {
  const router = useRouter();
  const formId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const keyCounter = useRef(0);
  const nextKey = () => `new-${keyCounter.current++}`;

  const [title, setTitle] = useState(post?.title ?? "");
  const [body, setBody] = useState(post?.body ?? "");
  const [image, setImage] = useState<EditorImage | null>(
    post?.imagePath && post.imageUrl
      ? { path: post.imagePath, url: post.imageUrl, width: post.imageWidth, height: post.imageHeight, isNewUpload: false }
      : null,
  );
  const [imageAlt, setImageAlt] = useState(post?.imageAlt ?? "");
  const [publishedAt, setPublishedAt] = useState(() => toLocalInput(post?.publishedAt ?? new Date().toISOString()));
  const [pollEnabled, setPollEnabled] = useState(Boolean(post?.poll));
  const [pollQuestion, setPollQuestion] = useState(post?.poll?.question ?? "");
  const [pollClosesAt, setPollClosesAt] = useState(post?.poll?.closesAt ? toLocalInput(post.poll.closesAt) : "");
  const [options, setOptions] = useState<OptionDraft[]>(() =>
    post?.poll?.options.length
      ? post.poll.options.map((option) => ({ key: option.id, id: option.id, label: option.label }))
      : [
          { key: "initial-0", label: "" },
          { key: "initial-1", label: "" },
        ],
  );

  const [uploading, setUploading] = useState(false);
  const [imageError, setImageError] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  async function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setImageError("");
    setUploading(true);
    try {
      const { blob, width, height } = await resizeImage(file);
      const month = new Date().toISOString().slice(0, 7);
      const path = `${month}/${crypto.randomUUID()}.jpg`;
      const supabase = createClient();
      const { error: uploadError } = await supabase.storage
        .from(POST_IMAGES_BUCKET)
        .upload(path, blob, { contentType: "image/jpeg", cacheControl: "31536000" });
      if (uploadError) throw uploadError;
      // An image uploaded earlier in this session and never saved can be discarded right away.
      if (image?.isNewUpload) await supabase.storage.from(POST_IMAGES_BUCKET).remove([image.path]);
      setImage({ path, url: getPostImageUrl(path), width, height, isNewUpload: true });
    } catch {
      setImageError("לא הצלחנו להעלות את התמונה. נסי שוב, או שמרי אותה קודם כ-JPG.");
    } finally {
      setUploading(false);
    }
  }

  async function removeImage() {
    if (image?.isNewUpload) await createClient().storage.from(POST_IMAGES_BUCKET).remove([image.path]);
    setImage(null);
    setImageAlt("");
  }

  function updateOption(key: string, label: string) {
    setOptions((current) => current.map((option) => (option.key === key ? { ...option, label } : option)));
  }

  function save(status: "draft" | "published") {
    setError("");
    const input: PostInput = {
      id: post?.id,
      title,
      body,
      imagePath: image?.path ?? null,
      imageAlt,
      imageWidth: image?.width ?? null,
      imageHeight: image?.height ?? null,
      publishedAt: new Date(publishedAt).toISOString(),
      status,
      poll: pollEnabled
        ? {
            question: pollQuestion,
            closesAt: pollClosesAt ? new Date(pollClosesAt).toISOString() : null,
            options: options.map(({ id, label }) => ({ id, label })),
          }
        : null,
    };
    startTransition(async () => {
      const result = await savePost(input).catch(() => ({ ok: false as const, error: "השמירה נכשלה. נסי שוב." }));
      if (!result.ok) {
        setError(result.error);
        return;
      }
      router.push("/admin");
      router.refresh();
    });
  }

  const busy = pending || uploading;
  const fieldId = (name: string) => `${formId}-${name}`;

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        save("published");
      }}
      className="space-y-8"
    >
      <div>
        <Label htmlFor={fieldId("title")}>
          כותרת <span className="font-normal text-muted">(לא חובה)</span>
        </Label>
        <Input id={fieldId("title")} value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} />
      </div>

      <div>
        <Label htmlFor={fieldId("body")}>הטקסט</Label>
        <Textarea
          id={fieldId("body")}
          rows={9}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="אפשר להדביק כאן את ההודעה מהקבוצה. שבירות שורה וקישורים יישמרו."
          maxLength={10000}
        />
      </div>

      <fieldset className="space-y-4">
        <legend className="mb-2 text-sm font-semibold text-forest-deep">תמונה</legend>
        {image ? (
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-2xl border border-line bg-sage-soft">
              {/* eslint-disable-next-line @next/next/no-img-element -- preview of a just-uploaded file */}
              <img src={image.url} alt="" className="max-h-80 w-full object-contain" />
              <button
                type="button"
                onClick={removeImage}
                className="absolute top-3 end-3 inline-flex items-center gap-1 rounded-lg bg-white/95 px-3 py-1.5 text-sm font-semibold text-accent-strong shadow"
              >
                <X aria-hidden="true" className="size-4" />
                הסרת התמונה
              </button>
            </div>
            <div>
              <Label htmlFor={fieldId("alt")}>תיאור קצר של התמונה</Label>
              <Input
                id={fieldId("alt")}
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder="למשל: קערת יוגורט עם תותים וגרנולה"
                maxLength={300}
                aria-describedby={fieldId("alt-hint")}
              />
              <p id={fieldId("alt-hint")} className="mt-1.5 text-xs text-muted">
                התיאור מוקרא לאנשים שמשתמשים בקורא מסך.
              </p>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-sage bg-white px-6 py-10 text-forest transition-colors hover:bg-sage-soft/40 disabled:opacity-60"
          >
            {uploading ? <Loader2 aria-hidden="true" className="size-7 animate-spin" /> : <ImagePlus aria-hidden="true" className="size-7" />}
            <span className="font-semibold">{uploading ? "מעלה את התמונה..." : "בחירת תמונה"}</span>
            <span className="text-xs text-muted">JPG, PNG או WebP. התמונה תוקטן אוטומטית.</span>
          </button>
        )}
        {image && (
          <Button type="button" variant="soft" size="sm" onClick={() => fileInputRef.current?.click()} disabled={uploading}>
            {uploading && <Loader2 aria-hidden="true" className="animate-spin" />}
            החלפת התמונה
          </Button>
        )}
        <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp,image/*" onChange={handleFile} className="sr-only" tabIndex={-1} aria-hidden="true" />
        <p role="status" className="text-sm text-accent-strong empty:hidden">
          {imageError}
        </p>
      </fieldset>

      <fieldset className="rounded-2xl border border-line bg-white p-5">
        <legend className="sr-only">סקר</legend>
        <label className="flex cursor-pointer items-center justify-between gap-4">
          <span className="flex items-center gap-2 font-semibold text-forest-deep">
            <BarChart3 aria-hidden="true" className="size-5 text-accent-strong" />
            הוספת סקר
          </span>
          <input
            type="checkbox"
            checked={pollEnabled}
            onChange={(e) => setPollEnabled(e.target.checked)}
            className="size-5 accent-[var(--forest)]"
          />
        </label>

        {pollEnabled && (
          <div className="mt-5 space-y-5">
            {pollVotes > 0 && (
              <p className="flex gap-2 rounded-lg bg-accent-soft/60 p-3 text-sm leading-6 text-accent-strong">
                <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                בסקר הזה כבר יש {pollVotes} הצבעות. אפשר לתקן ניסוח, אבל מחיקת תשובה תמחק גם את ההצבעות שלה.
              </p>
            )}
            <div>
              <Label htmlFor={fieldId("poll-question")}>השאלה</Label>
              <Input
                id={fieldId("poll-question")}
                value={pollQuestion}
                onChange={(e) => setPollQuestion(e.target.value)}
                placeholder="למשל: מה הכי קשה לכם בארוחת ערב?"
                maxLength={300}
              />
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-forest-deep">תשובות</p>
              <ul className="space-y-2.5">
                {options.map((option, index) => (
                  <li key={option.key} className="flex items-center gap-2">
                    <Input
                      aria-label={`תשובה ${index + 1}`}
                      value={option.label}
                      onChange={(e) => updateOption(option.key, e.target.value)}
                      maxLength={120}
                    />
                    <button
                      type="button"
                      onClick={() => setOptions((current) => current.filter((o) => o.key !== option.key))}
                      disabled={options.length <= 2}
                      className="grid size-12 shrink-0 place-items-center rounded-xl border border-line text-muted hover:text-accent-strong disabled:opacity-40"
                    >
                      <Trash2 aria-hidden="true" className="size-4" />
                      <span className="sr-only">הסרת תשובה {index + 1}</span>
                    </button>
                  </li>
                ))}
              </ul>
              {options.length < MAX_OPTIONS && (
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  className="mt-2"
                  onClick={() => setOptions((current) => [...current, { key: nextKey(), label: "" }])}
                >
                  <Plus aria-hidden="true" />
                  הוספת תשובה
                </Button>
              )}
            </div>
            <div>
              <Label htmlFor={fieldId("poll-closes")}>
                סגירת הסקר <span className="font-normal text-muted">(לא חובה)</span>
              </Label>
              <Input
                id={fieldId("poll-closes")}
                type="datetime-local"
                value={pollClosesAt}
                onChange={(e) => setPollClosesAt(e.target.value)}
                className="max-w-xs"
              />
            </div>
          </div>
        )}
      </fieldset>

      <div>
        <Label htmlFor={fieldId("date")}>תאריך פרסום</Label>
        <Input
          id={fieldId("date")}
          type="datetime-local"
          value={publishedAt}
          onChange={(e) => setPublishedAt(e.target.value)}
          className="max-w-xs"
          aria-describedby={fieldId("date-hint")}
          required
        />
        <p id={fieldId("date-hint")} className="mt-1.5 text-xs text-muted">
          אפשר לבחור תאריך קודם כדי להעלות עדכונים ישנים מהקבוצה. תאריך עתידי יפרסם את העדכון רק במועד הזה.
        </p>
      </div>

      <div role="alert" className="empty:hidden">
        {error && (
          <p className="flex items-center gap-2 rounded-xl bg-accent-soft/60 p-4 text-sm text-accent-strong">
            <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
            {error}
          </p>
        )}
      </div>

      <div className={cn("sticky bottom-0 -mx-4 flex flex-wrap gap-3 border-t border-line bg-cream/95 px-4 py-4 sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0")}>
        <Button type="submit" disabled={busy}>
          {pending && <Loader2 aria-hidden="true" className="animate-spin" />}
          {post?.status === "published" ? "שמירת שינויים" : "פרסום"}
        </Button>
        <Button type="button" variant="outline" disabled={busy} onClick={() => save("draft")}>
          {post?.status === "published" ? "העברה לטיוטה" : "שמירה כטיוטה"}
        </Button>
        <Button type="button" variant="link" onClick={() => router.push("/admin")} disabled={pending}>
          ביטול
        </Button>
      </div>
    </form>
  );
}
