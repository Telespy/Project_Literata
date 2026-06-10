import { NextResponse } from "next/server";
import {
  createSessionToken,
  sessionCookieOptions,
  SESSION_COOKIE,
  validateLogin,
  verifyPassword,
} from "@/lib/auth";
import { db } from "@/lib/mock-data";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corpo inválido." }, { status: 400 });
  }

  const { email, password } = (body ?? {}) as Record<string, unknown>;

  const { valid, errors } = validateLogin({ email, password });
  if (!valid) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const user = db.findUserByEmail((email as string).trim());

  // Mensagem genérica: não revela se o e-mail existe (evita enumeração).
  const invalid = NextResponse.json(
    { error: "E-mail ou senha incorretos." },
    { status: 401 },
  );

  if (!user || !verifyPassword(password as string, user.passwordHash)) {
    return invalid;
  }

  const token = createSessionToken(user.id, user.role);
  const res = NextResponse.json({
    user: db.publicUserById(user.id),
  });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);
  return res;
}
