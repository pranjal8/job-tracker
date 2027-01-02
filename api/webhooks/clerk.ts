import { verifyWebhook } from "@clerk/backend/webhooks";
import { db } from "../../server/db.js";

// Clerk calls this URL when something happens to a user
export async function POST(request: Request) {
  let event;
  try {
    event = await verifyWebhook(request); // checks that Clerk really sent it
  } catch {
    return Response.json({ error: "Invalid signature" }, { status: 400 });
  }

  // The id check matters: with an undefined userId, Prisma would delete every row
  if (event.type === "user.deleted" && event.data.id) {
    await db.application.deleteMany({ where: { userId: event.data.id } });
    await db.analysisUsage.deleteMany({ where: { userId: event.data.id } }); // new line
  }

  return new Response(null, { status: 204 });
}
