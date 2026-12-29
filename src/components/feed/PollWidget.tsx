"use client";

import { useEffect, useId, useState, useTransition } from "react";
import { BarChart3, Check, Loader2 } from "lucide-react";

import { castVote, getPollState } from "@/app/(site)/community/actions";
import { isPollClosed, type Poll, type PollResults } from "@/lib/feed-shared";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type ViewState =
  | { kind: "loading" }
  | { kind: "unavailable" }
  | { kind: "open" }
  | { kind: "results"; votedOptionId: string | null; results: PollResults };

export function PollWidget({ poll }: { poll: Poll }) {
  const headingId = useId();
  const [view, setView] = useState<ViewState>({ kind: "loading" });
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();
  const closed = isPollClosed(poll);

  useEffect(() => {
    let active = true;
    getPollState(poll.id)
      .then((state) => {
        if (!active) return;
        if (state.status !== "ready") setView({ kind: "unavailable" });
        else if (state.results) setView({ kind: "results", votedOptionId: state.votedOptionId, results: state.results });
        else setView({ kind: "open" });
      })
      .catch(() => active && setView({ kind: "unavailable" }));
    return () => {
      active = false;
    };
  }, [poll.id]);

  function vote(optionId: string) {
    setMessage("");
    startTransition(async () => {
      const result = await castVote(poll.id, optionId).catch(() => ({ status: "error" as const }));
      if (result.status === "voted") {
        setView({ kind: "results", votedOptionId: result.votedOptionId, results: result.results });
        setMessage("תודה! ההצבעה נקלטה.");
        trackEvent("poll_voted", { poll_id: poll.id });
      } else if (result.status === "closed") {
        setMessage("הסקר הזה כבר נסגר.");
      } else {
        setMessage("לא הצלחנו לקלוט את ההצבעה. אפשר לנסות שוב בעוד רגע.");
      }
    });
  }

  return (
    <section aria-labelledby={headingId} className="rounded-2xl border border-line bg-cream/60 p-5 sm:p-6">
      <p className="mb-1 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-strong">
        <BarChart3 aria-hidden="true" className="size-3.5" />
        סקר{closed && " · הסתיים"}
      </p>
      <h3 id={headingId} className="font-sans text-lg font-bold leading-snug">
        {poll.question}
      </h3>

      {view.kind === "loading" && (
        <p className="mt-4 flex items-center gap-2 text-sm text-muted">
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          טוען את הסקר...
        </p>
      )}

      {view.kind === "unavailable" && (
        <p className="mt-4 text-sm text-muted">ההצבעה לא זמינה כרגע.</p>
      )}

      {view.kind === "open" && !closed && (
        <ul className="mt-4 space-y-2.5">
          {poll.options.map((option) => (
            <li key={option.id}>
              <button
                type="button"
                disabled={pending}
                onClick={() => vote(option.id)}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3 text-start font-medium transition-colors hover:border-forest hover:bg-sage-soft/50 disabled:opacity-60"
              >
                {option.label}
                <span aria-hidden="true" className="size-4 shrink-0 rounded-full border-2 border-sage" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {view.kind === "open" && closed && (
        <p className="mt-4 text-sm text-muted">הסקר הסתיים.</p>
      )}

      {view.kind === "results" && <ResultBars poll={poll} {...view} />}

      <p role="status" aria-live="polite" className="mt-3 text-sm text-forest empty:hidden">
        {message}
      </p>
    </section>
  );
}

function ResultBars({ poll, votedOptionId, results }: { poll: Poll; votedOptionId: string | null; results: PollResults }) {
  return (
    <>
      <ul className="mt-4 space-y-3">
        {poll.options.map((option) => {
          const count = results.counts[option.id] ?? 0;
          const percent = results.total ? Math.round((count / results.total) * 100) : 0;
          const mine = option.id === votedOptionId;
          return (
            <li key={option.id}>
              <div className="mb-1 flex items-center justify-between gap-3 text-sm">
                <span className={cn("flex items-center gap-1.5", mine && "font-bold text-forest-deep")}>
                  {mine && <Check aria-hidden="true" className="size-4 text-forest" />}
                  {option.label}
                  {mine && <span className="sr-only">(הבחירה שלכם)</span>}
                </span>
                <span className="font-semibold tabular-nums text-muted">{percent}%</span>
              </div>
              <div
                role="meter"
                aria-label={option.label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
                className="h-2.5 overflow-hidden rounded-full bg-white"
              >
                <div
                  className={cn("h-full rounded-full transition-[width] duration-500", mine ? "bg-forest" : "bg-sage")}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-muted">
        {results.total === 1 ? "הצבעה אחת" : `${results.total} הצבעות`}
      </p>
    </>
  );
}
