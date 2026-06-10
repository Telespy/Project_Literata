"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { buttonClass } from "@/components/ui";

function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setFormError("");
    setSubmitting(true);
    const res = await login(email, password);
    setSubmitting(false);
    if (res.ok) {
      router.push(next);
      router.refresh();
    } else if (res.errors) {
      setErrors(res.errors);
    } else {
      setFormError(res.error || "Não foi possível entrar.");
    }
  }

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
      <div className="p-8">
        <h1 className="font-serif text-3xl text-brand-blue">Entrar</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Acesse seu painel na LITERATA.
        </p>

        {formError && (
          <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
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
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border px-4 py-2.5 focus:border-brand-green"
              required
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className={`${buttonClass("primary")} w-full`}
          >
            {submitting ? "Entrando…" : "Entrar"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Não tem conta?{" "}
          <Link href="/auth/register" className="font-medium text-brand-green hover:underline">
            Criar conta
          </Link>
        </p>

        <div className="mt-6 rounded-lg bg-surface p-4 text-xs text-muted-foreground">
          <p className="font-semibold text-foreground">Contas de demonstração</p>
          <p className="mt-1">Leitor: leitor@literata.com</p>
          <p>Autor: autor@literata.com</p>
          <p>Literata: literata@literata.com</p>
          <p className="mt-1">Senha (todas): <code>Senha123</code></p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16">
      <Suspense fallback={<div className="text-muted-foreground">Carregando…</div>}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
