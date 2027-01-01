//auth.ts, where your server checks who is calling.  // this file answer one question: who is calling?

import { verifyToken } from "@clerk/backend";

export async function getUserId(request: Request): Promise<string | null> {
  const token = request.headers.get("authorization")?.replace("Bearer ", "");

  if (!token) return null;

  try {
    const claims = await verifyToken(token, { secretKey: process.env.CLERK_SECRET_KEY });
    return claims.sub;
  } catch (error) {
    return null;
  }
}
