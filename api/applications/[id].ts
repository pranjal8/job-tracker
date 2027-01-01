// The square brackets mean "any id goes here"

import { z } from "zod";
import { getUserId } from "../../server/auth.js";
import { db } from "../../server/db.js";
import { changes } from "../../server/schema.js";

function getId(request: Request) {
  const last = new URL(request.url).pathname.split("/").pop();

  return z.uuid().safeParse(last).data; // undefined if it isn't a real id
}

export async function PATCH(request: Request) {
  const userId = await getUserId(request);
  if (!userId) return Response.json({ error: "Please sign in" }, { status: 401 });

  const id = getId(request);
  if (!id) return Response.json({ error: "Not found" }, { status: 404 });

  const result = changes.safeParse(await request.json().catch(() => null));
  if (!result.success) return Response.json({ error: "Invalid changes" }, { status: 400 });

  const { count } = await db.application.updateMany({
    where: { id, userId },
    data: result.data,
  });
  if (count === 0) return Response.json({ error: "Not found" }, { status: 404 });
  return new Response(null, { status: 204 });
}

export async function DELETE(request: Request) {
  const userId = await getUserId(request);
  if (!userId) return Response.json({ error: "Please sign in" }, { status: 401 });

  const id = getId(request);
  if (!id) return Response.json({ error: "Not found" }, { status: 404 });

  const { count } = await db.application.deleteMany({
    where: {
      id: id,
      userId: userId,
    },
  });
  if (count === 0) return Response.json({ error: "Not found" }, { status: 404 });
  return new Response(null, { status: 204 });
}
