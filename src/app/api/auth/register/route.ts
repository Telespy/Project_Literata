import { NextResponse } from "next/server";
import {
  createSessionToken,
  hashPassword,
  sessionCookieOptions,
  SESSION_COOKIE,
  validateRegistration,
} from "@/lib/auth";
import { db } from "@/lib/mock-data";
import type { UserRole } from "@/lib/types";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corpo inválido." }, { status: 400 });
  }

  const { name, email, password, role } = (body ?? {}) as Record<
    string,
    unknown
  >;

  const { valid, errors } = validateRegistration({ name, email, password, role });
  if (!valid) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const normalizedEmail = (email as string).trim().toLowerCase();
  if (db.findUserByEmail(normalizedEmail)) {
    return NextResponse.json(
      { errors: { email: "Este e-mail já está cadastrado." } },
      { status: 409 },
    );
  }

  const user = db.createUser({
    name: (name as string).trim(),
    email: normalizedEmail,
    role: role as UserRole,
    passwordHash: hashPassword(password as string),
  });

  const token = createSessionToken(user.id, user.role);
  const res = NextResponse.json({ user }, { status: 201 });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);
  return res;
}
