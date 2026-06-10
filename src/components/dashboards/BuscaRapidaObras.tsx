"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// Busca rápida do leitor: o foco do leitor é encontrar obras para ler de
// forma facilitada, então o painel já abre com um campo de busca e atalhos
// de gênero que levam à página /obras com o filtro aplicado.
export default function BuscaRapidaObras({ genres }: { genres: string[] }) {
  const router = useRouter();
  const [q, setQ] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    router.push(`/obras${params.toString() ? `?${params}` : ""}`);
  }

  return (
    <section className="rounded-2xl border border-border bg-surface p-6">
      <h2 className="font-serif text-xl text-foreground">
        Encontre sua próxima leitura
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Busque por título, autor ou tema — ou comece por um gênero.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar por título, autor ou tema…"
          className="w-full rounded-full border border-border bg-background px-5 py-2.5 text-sm focus:border-brand-green"
          aria-label="Buscar obras"
        />
        <button
          type="submit"
          className="rounded-full bg-brand-green px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-green-dark"
        >
          Buscar
        </button>
      </form>

      {genres.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {genres.map((g) => (
            <Link
              key={g}
              href={`/obras?genre=${encodeURIComponent(g)}`}
              className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-foreground transition-colors hover:border-brand-green hover:text-brand-green"
            >
              {g}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
