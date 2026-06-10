"use client";

import { useEffect, useState } from "react";
import type { Servico } from "@/lib/types";
import { SERVICE_TYPES } from "@/lib/types";
import ServicoCard from "@/components/ServicoCard";

export default function ServicosBrowser({ initial }: { initial: Servico[] }) {
  const [servicos, setServicos] = useState<Servico[]>(initial);
  const [type, setType] = useState("Todos");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      const params = new URLSearchParams();
      if (type !== "Todos") params.set("type", type);
      if (q) params.set("q", q);
      try {
        const res = await fetch(`/api/servicos?${params}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        setServicos(data.servicos ?? []);
      } catch {
        /* abortado */
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [type, q]);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar serviço…"
          className="w-full rounded-full border border-border bg-background px-5 py-2.5 text-sm md:max-w-sm"
        />
        <div className="flex flex-wrap gap-2">
          {["Todos", ...SERVICE_TYPES].map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                type === t
                  ? "border-brand-green bg-brand-green text-white"
                  : "border-border bg-background hover:bg-surface"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <p className="mb-4 text-sm text-muted-foreground">Carregando…</p>
      )}

      {servicos.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">
          Nenhum serviço encontrado.
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {servicos.map((s) => (
            <ServicoCard key={s.id} servico={s} />
          ))}
        </div>
      )}
    </div>
  );
}
