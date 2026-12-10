"use server";

import { createHmac, randomUUID } from "node:crypto";
import { cookies } from "next/headers";

import { getPublishedPosts } from "@/lib/feed";
import type { FeedPost, PollResults } from "@/lib/feed-shared";
import { createServiceClient } from "@/lib/supabase/service";

const VOTER_COOKIE = "mp_voter";
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type PollState =
  | { status: "ready"; votedOptionId: string | null; results: PollResults | null }
  | { status: "unavailable" };

export type VoteResult =
  | { status: "voted"; votedOptionId: string; results: PollResults }
  | { status: "closed" | "invalid" | "unavailable" | "error" };

function hashVoter(voterId: string) {
  const secret = process.env.VOTE_HASH_SECRET;
  if (!secret) return null;
  return createHmac("sha256", secret).update(voterId).digest("hex");
}

async function getResults(pollId: string): Promise<PollResults | null> {
  const supabase = createServiceClient();
  if (!supabase) return null;
  const { data, error } = await supabase.from("poll_results").select("option_id, votes").eq("poll_id", pollId);
  if (error || !data) return null;
  const counts: Record<string, number> = {};
  let total = 0;
  for (const row of data) {
    counts[row.option_id] = row.votes;
    total += row.votes;
  }
  return { total, counts };
}

/**
 * Called when a poll mounts: has this browser voted? Results are returned once the
 * visitor has voted, or to everyone after the poll closes.
 */
export async function getPollState(pollId: string): Promise<PollState> {
  if (!UUID_PATTERN.test(pollId)) return { status: "unavailable" };
  const supabase = createServiceClient();
  if (!supabase || !process.env.VOTE_HASH_SECRET) return { status: "unavailable" };

  const { data: poll } = await supabase.from("polls").select("closes_at").eq("id", pollId).maybeSingle();
  if (!poll) return { status: "unavailable" };
  const closed = Boolean(poll.closes_at && new Date(poll.closes_at).getTime() <= Date.now());

  const voterId = (await cookies()).get(VOTER_COOKIE)?.value;
  let votedOptionId: string | null = null;
  if (voterId) {
    const { data } = await supabase
      .from("poll_votes")
      .select("option_id")
      .eq("poll_id", pollId)
      .eq("voter_hash", hashVoter(voterId)!)
      .maybeSingle();
    votedOptionId = data?.option_id ?? null;
  }

  const results = votedOptionId || closed ? await getResults(pollId) : null;
  return { status: "ready", votedOptionId, results };
}

export async function castVote(pollId: string, optionId: string): Promise<VoteResult> {
  if (!UUID_PATTERN.test(pollId) || !UUID_PATTERN.test(optionId)) return { status: "invalid" };
  const supabase = createServiceClient();
  if (!supabase || !process.env.VOTE_HASH_SECRET) return { status: "unavailable" };

  // The service client bypasses RLS, so check visibility explicitly.
  const { data: poll } = await supabase
    .from("polls")
    .select("id, closes_at, posts!inner(status, published_at), poll_options(id)")
    .eq("id", pollId)
    .maybeSingle();

  const post = poll && (Array.isArray(poll.posts) ? poll.posts[0] : poll.posts);
  const visible = post && post.status === "published" && new Date(post.published_at).getTime() <= Date.now();
  if (!poll || !visible || !poll.poll_options.some((option: { id: string }) => option.id === optionId)) {
    return { status: "invalid" };
  }
  if (poll.closes_at && new Date(poll.closes_at).getTime() <= Date.now()) return { status: "closed" };

  const cookieStore = await cookies();
  let voterId = cookieStore.get(VOTER_COOKIE)?.value;
  if (!voterId || !UUID_PATTERN.test(voterId)) {
    voterId = randomUUID();
    cookieStore.set(VOTER_COOKIE, voterId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 365 * 2,
      path: "/",
    });
  }
  const voterHash = hashVoter(voterId)!;

  const { error } = await supabase.from("poll_votes").insert({ poll_id: pollId, option_id: optionId, voter_hash: voterHash });

  if (error && error.code !== "23505") {
    console.error("Failed to record vote", error.message);
    return { status: "error" };
  }

  // 23505 = this browser already voted; report the vote that's on record.
  let votedOptionId = optionId;
  if (error) {
    const { data: existing } = await supabase
      .from("poll_votes")
      .select("option_id")
      .eq("poll_id", pollId)
      .eq("voter_hash", voterHash)
      .maybeSingle();
    votedOptionId = existing?.option_id ?? optionId;
  }

  const results = await getResults(pollId);
  if (!results) return { status: "error" };
  return { status: "voted", votedOptionId, results };
}

/** Next page of the feed for the "older updates" button. */
export async function loadOlderPosts(before: string): Promise<FeedPost[]> {
  if (Number.isNaN(Date.parse(before))) return [];
  return getPublishedPosts({ before });
}
