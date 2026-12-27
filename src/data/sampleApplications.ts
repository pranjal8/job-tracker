import type { Application } from "../types";

const DAY = 86_400_000;

// Dates are computed from today, so the demo never goes stale.
const ago = (days: number) => new Date(Date.now() - days * DAY).toISOString();
// "en-CA" formats a date as YYYY-MM-DD in local time
const inDaysDate = (days: number) => new Date(Date.now() + days * DAY).toLocaleDateString("en-CA");

// Neutral demo data: this is what a first-time visitor sees.
export const applicationList: Application[] = [
  {
    id: 1,
    company: "Acme Labs",
    role: "Frontend Developer",
    status: "wishlist",
    link: "https://example.com/jobs/101",
    notes: "Saw it on a careers page",
    createdAt: ago(1),
  },
  {
    id: 2,
    company: "Northwind Digital",
    role: "React Developer",
    status: "wishlist",
    link: "https://example.com/jobs/102",
    createdAt: ago(2),
  },
  {
    id: 3,
    company: "Globex Systems",
    role: "Frontend Engineer",
    status: "applied",
    link: "https://example.com/jobs/103",
    notes: "Applied through a referral",
    createdAt: ago(9), // older than 7 days: appears under "Time to follow up"
  },
  {
    id: 4,
    company: "Initech",
    role: "UI Engineer",
    status: "applied",
    link: "https://example.com/jobs/104",
    createdAt: ago(8), // also a follow-up
  },
  {
    id: 5,
    company: "Soylent Corp",
    role: "React Developer",
    status: "applied",
    link: "https://example.com/jobs/105",
    createdAt: ago(2), // recent: not a follow-up yet
  },
  {
    id: 6,
    company: "Umbrella Software",
    role: "Senior Frontend Developer",
    status: "interview",
    link: "https://example.com/jobs/106",
    notes: "Technical round",
    interviewDate: inDaysDate(1),
    createdAt: ago(6),
  },
  {
    id: 7,
    company: "Vandelay Industries",
    role: "Frontend Engineer",
    status: "interview",
    link: "https://example.com/jobs/107",
    interviewDate: inDaysDate(4),
    createdAt: ago(4),
  },
  {
    id: 8,
    company: "Stark Web Studio",
    role: "React Engineer",
    status: "offer",
    link: "https://example.com/jobs/108",
    createdAt: ago(3),
  },
  {
    id: 9,
    company: "Wayne Interactive",
    role: "Frontend Developer",
    status: "rejected",
    link: "https://example.com/jobs/109",
    createdAt: ago(14),
  },
];
