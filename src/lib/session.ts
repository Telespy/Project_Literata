// Leitura da sessão no servidor (Server Components e Route Handlers).
import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySessionToken } from "./auth";
import { db } from "./mock-data";
import type { PublicUser } from "./types";

export async function getCurrentUser(): Promise<PublicUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const payload = verifySessionToken(token);
  if (!payload) return null;
  return db.publicUserById(payload.sub) ?? null;
}
