// Utilitários de autenticação para a demo da LITERATA.
//
// IMPORTANTE: este é um sistema **somente frontend** com armazenamento em
// memória. As práticas abaixo (hash de senha com scrypt, token assinado com
// HMAC, cookie httpOnly) demonstram a postura de segurança correta, mas em
// produção o armazenamento/segredo deveriam vir de um backend real.

import {
  randomBytes,
  scryptSync,
  timingSafeEqual,
  createHmac,
} from "node:crypto";
import type { UserRole } from "./types";
import { ROLES } from "./types";

export const SESSION_COOKIE = "literata_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 dias

// Em produção use uma variável de ambiente forte e secreta.
const SECRET =
  process.env.LITERATA_SESSION_SECRET ??
  "literata-dev-secret-troque-em-producao";

/* ----------------------------- Senhas ----------------------------- */

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const derived = scryptSync(password, salt, 64);
  const keyBuffer = Buffer.from(key, "hex");
  if (keyBuffer.length !== derived.length) return false;
  return timingSafeEqual(keyBuffer, derived);
}

/* ----------------------------- Tokens ----------------------------- */

interface SessionPayload {
  sub: string; // user id
  role: UserRole;
  exp: number; // epoch seconds
}

function base64url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function sign(data: string): string {
  return base64url(createHmac("sha256", SECRET).update(data).digest());
}

export function createSessionToken(userId: string, role: UserRole): string {
  const payload: SessionPayload = {
    sub: userId,
    role,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const body = base64url(JSON.stringify(payload));
  return `${body}.${sign(body)}`;
}

export function verifySessionToken(token: string | undefined | null):
  | SessionPayload
  | null {
  if (!token) return null;
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;

  // Verificação de assinatura em tempo constante.
  const expected = sign(body);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(body, "base64").toString("utf8"),
    ) as SessionPayload;
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_TTL_SECONDS,
};

/* --------------------------- Validação --------------------------- */

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegistration(input: {
  name?: unknown;
  email?: unknown;
  password?: unknown;
  role?: unknown;
}): ValidationResult {
  const errors: Record<string, string> = {};

  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const password = typeof input.password === "string" ? input.password : "";
  const role = input.role;

  if (name.length < 2 || name.length > 60) {
    errors.name = "O nome deve ter entre 2 e 60 caracteres.";
  }
  if (!EMAIL_RE.test(email) || email.length > 120) {
    errors.email = "Informe um e-mail válido.";
  }
  if (password.length < 8 || password.length > 128) {
    errors.password = "A senha deve ter pelo menos 8 caracteres.";
  } else if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    errors.password = "A senha deve conter letras e números.";
  }
  if (typeof role !== "string" || !ROLES.includes(role as UserRole)) {
    errors.role = "Selecione um tipo de conta válido.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateLogin(input: {
  email?: unknown;
  password?: unknown;
}): ValidationResult {
  const errors: Record<string, string> = {};
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const password = typeof input.password === "string" ? input.password : "";
  if (!EMAIL_RE.test(email)) errors.email = "Informe um e-mail válido.";
  if (password.length < 1) errors.password = "Informe sua senha.";
  return { valid: Object.keys(errors).length === 0, errors };
}
