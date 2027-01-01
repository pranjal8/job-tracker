import { z } from "zod";

export const newApplication = z.object({
  id: z.uuid(),
  company: z.string().trim().min(1).max(120),
  role: z.string().trim().min(1).max(120),
  status: z.enum(["wishlist", "applied", "interview", "offer", "rejected"]),
  link: z.union([z.literal(""), z.url({ protocol: /^https?$/ })]),
  notes: z.string().max(5000).nullish(),
  interviewDate: z.string().nullish(),
  createdAt: z.iso.datetime().optional(),
});

// For updates: you can't change id or createdAt, and every field is optional
export const changes = newApplication.omit({ id: true, createdAt: true }).partial();
