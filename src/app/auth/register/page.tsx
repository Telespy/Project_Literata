"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { buttonClass } from "@/components/ui";
import { ROLE_DESCRIPTIONS, ROLE_LABELS, ROLES } from "@/lib/types";
import type { UserRole } from "@/lib/types";

const ROLE_EMOJI: Record<UserRole, string> = {
  leitor: "📖",
  literata: "✍️",
  autor: "🖋️",
};

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();

  const [role, setRole] = useState<UserRole | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!role) return;
    setErrors({});
    setFormError("");
    setSubmitting(true);
    const res = await register({ name, email, password, role });
    setSubmitting(false);
    if (res.ok) {
      router.push("/dashboard");
      router.refresh();
    } else if (res.errors) {
      setErrors(res.errors);
    } else {
      setFormError(res.error || "Não foi possível criar a conta.");
    }
  }

  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16">
      <div className="w-full max-w-xl">
        {/* Etapa 1 — escolha do tipo de conta */}
        {!role ? (
          <div className="text-center">
            <h1 className="font-serif text-3xl text-brand-blue">
              Como você quer começar?
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Escolha o tipo de conta. É assim que definimos sua experiência.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {ROLES.map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => setRole(r)}
                  className="group rounded-2xl border border-border bg-background p-6 text-center transition-colors hover:border-brand-green hover:bg-surface"
                >
                  <div className="text-3xl">{ROLE_EMOJI[r]}</div>
                  <div className="mt-3 font-serif text-xl text-foreground">
                    {ROLE_LABELS[r]}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {ROLE_DESCRIPTIONS[r]}
                  </p>
                </button>
              ))}
            </div>

            <p className="mt-8 text-sm text-muted-foreground">
              Já tem conta?{" "}
              <Link
                href="/auth/login"
                className="font-medium text-brand-green hover:underline"
              >
                Entrar
              </Link>
            </p>
          </div>
        ) : (
          /* Etapa 2 — dados da conta */
          <div className="mx-auto max-w-md rounded-2xl border border-border bg-background p-8 shadow-sm">
            <button
              type="button"
              onClick={() => {
                setRole(null);
                setErrors({});
                setFormError("");
              }}
              className="text-sm text-muted-foreground hover:text-brand-green"
            >
              ← Trocar tipo de conta
            </button>

            <div className="mt-4 flex items-center gap-3">
              <span className="text-3xl">{ROLE_EMOJI[role]}</span>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Criando conta de
                </p>
                <h1 className="font-serif text-2xl text-brand-blue">
                  {ROLE_LABELS[role]}
                </h1>
              </div>
            </div>

            {formError && (
              <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="name" className="text-sm font-medium">
                  Nome completo
                </label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border px-4 py-2.5 focus:border-brand-green"
                  required
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium">
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border px-4 py-2.5 focus:border-brand-green"
                  required
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>
              <div>
                <label htmlFor="password" className="text-sm font-medium">
                  Senha
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border px-4 py-2.5 focus:border-brand-green"
                  required
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Mínimo de 8 caracteres, com letras e números.
                </p>
                {errors.password && (
                  <p className="mt-1 text-xs text-red-600">{errors.password}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className={`${buttonClass("primary")} w-full`}
              >
                {submitting ? "Criando…" : "Criar conta"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Já tem conta?{" "}
              <Link
                href="/auth/login"
                className="font-medium text-brand-green hover:underline"
              >
                Entrar
              </Link>
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
