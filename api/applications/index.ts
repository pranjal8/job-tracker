import { getUserId } from "../../server/auth.js";
import { db } from "../../server/db.js";

export async function GET(request: Request) {
  const userId = await getUserId(request);
  if (!userId) return Response.json({ error: "Please sign in" }, { status: 401 });

  const applications = await db.application.findMany({
    where: { userId: userId },
    orderBy: { createdAt: "asc" },
  });

  return Response.json(applications);
}
