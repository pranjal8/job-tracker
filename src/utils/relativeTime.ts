const DAY = 86_400_000;

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

// Whole calendar days from `from` to `to` (positive when `to` is later).
function daysBetween(from: Date, to: Date): number {
  return Math.round((startOfDay(to) - startOfDay(from)) / DAY);
}

// "2026-11-20" is a plain date: build it from its parts so it stays in local time.
function parseDay(value: string): Date {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date(value);
}

export const daysSince = (value: string, now = new Date()) => daysBetween(parseDay(value), now);
export const daysUntil = (value: string, now = new Date()) => daysBetween(now, parseDay(value));

export function daysAgo(value?: string): string {
  if (!value) return "";
  const days = daysSince(value);
  if (days <= 0) return "today";
  return days === 1 ? "1 day ago" : `${days} days ago`;
}

export function inDays(value?: string): string {
  if (!value) return "";
  const days = daysUntil(value);
  if (days <= 0) return "today";
  return days === 1 ? "tomorrow" : `in ${days} days`;
}
