import { STATUSES, type Status } from "../constants";
import type { Application } from "../types";
import { daysSince, daysUntil } from "./relativeTime";

export const FOLLOW_UP_AFTER_DAYS = 7;

export interface Stats {
  total: number;
  active: number;
  offers: number;
  responseRate: number | null; // percent, or null when nothing has been sent yet
  counts: Record<Status, number>;
  upcomingInterviews: Application[];
  followUps: Application[];
}

export function getStats(applications: Application[]): Stats {
  const counts = Object.fromEntries(STATUSES.map((s) => [s, 0] as const)) as Record<Status, number>;
  for (const a of applications) counts[a.status] += 1;

  const sent = applications.length - counts.wishlist;
  const responded = counts.interview + counts.offer + counts.rejected;

  const upcomingInterviews = applications
    .filter((a) => a.interviewDate && daysUntil(a.interviewDate) >= 0)
    .sort((a, b) => (a.interviewDate ?? "").localeCompare(b.interviewDate ?? ""));

  const followUps = applications
    .filter(
      (a) =>
        a.status === "applied" && a.createdAt && daysSince(a.createdAt) >= FOLLOW_UP_AFTER_DAYS,
    )
    .sort((a, b) => (a.createdAt ?? "").localeCompare(b.createdAt ?? ""));

  return {
    total: applications.length,
    active: counts.applied + counts.interview,
    offers: counts.offer,
    responseRate: sent === 0 ? null : Math.round((responded / sent) * 100),
    counts,
    upcomingInterviews,
    followUps,
  };
}
