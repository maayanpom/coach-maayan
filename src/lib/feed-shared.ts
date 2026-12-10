/** Feed types and helpers that are safe to use in both server and client components. */

export type PollOption = { id: string; label: string };

export type Poll = {
  id: string;
  question: string;
  closesAt: string | null;
  options: PollOption[];
};

export type FeedPost = {
  id: string;
  title: string | null;
  body: string;
  imageUrl: string | null;
  imagePath: string | null;
  imageAlt: string;
  imageWidth: number | null;
  imageHeight: number | null;
  publishedAt: string;
  poll: Poll | null;
};

export type PollResults = { total: number; counts: Record<string, number> };

export function isPollClosed(poll: Pick<Poll, "closesAt">) {
  return Boolean(poll.closesAt && new Date(poll.closesAt).getTime() <= Date.now());
}

const dateFormatter = new Intl.DateTimeFormat("he-IL", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jerusalem",
});

export function formatPostDate(iso: string) {
  return dateFormatter.format(new Date(iso));
}
