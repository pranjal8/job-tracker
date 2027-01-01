import { getUserId } from "../../server/auth.js";
import { db } from "../../server/db.js";
import { newApplication } from "../../server/schema.js";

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
