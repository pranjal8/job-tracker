import { STATUSES, type Status } from "../constants";
import type { Application } from "../types";
import { daysSince } from "./relativeTime";

export interface Row {
  label: string;
  count: number;
  tone?: string; // CSS class that sets the bar colour
}

export interface Insights {
  byStatus: Row[];
  funnel: Row[];
  weekly: Row[];
}

// Pure function: applications in, chart data out. No React, easy to test.
export function getInsights(applications: Application[], weeks = 6): Insights {
  const counts = Object.fromEntries(STATUSES.map((s) => [s, 0] as const)) as Record<Status, number>;
  for (const a of applications) counts[a.status] += 1;

  // One row per status, coloured like the board columns.
  const byStatus: Row[] = STATUSES.map((s) => ({ label: s, count: counts[s], tone: `seg-${s}` }));

  // Funnel: how many applications reached each stage or beyond.
  // Rejected cards only count under "applied", because we don't know how far they got.
  const sent = applications.length - counts.wishlist;
  const funnel: Row[] = [
    { label: "applied", count: sent },
    { label: "interview", count: counts.interview + counts.offer },
    { label: "offer", count: counts.offer },
  ];

  // Cards added per week, over rolling 7-day buckets ending today (oldest first).
  const buckets = new Array<number>(weeks).fill(0);
  for (const a of applications) {
    if (!a.createdAt) continue; // old cards saved before createdAt existed
    const weeksAgo = Math.floor(daysSince(a.createdAt) / 7);
    if (weeksAgo >= 0 && weeksAgo < weeks) buckets[weeks - 1 - weeksAgo] += 1;
  }
  const weekly: Row[] = buckets.map((count, i) => ({
    label: i === weeks - 1 ? "This week" : `${weeks - 1 - i}w ago`,
    count,
  }));

  return { byStatus, funnel, weekly };
}
