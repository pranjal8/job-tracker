import { getUserId } from "../../server/auth.js";
import { db } from "../../server/db.js";
import { z } from "zod";

const newApplication = z.object({
  id: z.uuid(),
  company: z.string().trim().min(1).max(120),
  role: z.string().trim().min(1).max(120),
  status: z.enum(["wishlist", "applied", "interview", "offer", "rejected"]),
  link: z.union([z.literal(""), z.url({ protocol: /^https?$/ })]),
  notes: z.string().max(5000).optional(),
  interviewDate: z.string().optional(),
  createdAt: z.iso.datetime().optional(),
});

export async function GET(request: Request) {
  const userId = await getUserId(request);
  if (!userId) return Response.json({ error: "Please sign in" }, { status: 401 });

  const applications = await db.application.findMany({
    where: { userId: userId },
    orderBy: { createdAt: "asc" },
  });

  return Response.json(applications);
}

export async function POST(request: Request) {
  const userId = await getUserId(request);
  if (!userId) return Response.json({ error: "Please sign in" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const result = newApplication.safeParse(body);
  if (!result.success) return Response.json({ error: "Invalid application" }, { status: 400 });

  const application = await db.application.create({
    data: {
      ...result.data,
      userId: userId,
    },
  });

  return Response.json(application, { status: 201 });
}
