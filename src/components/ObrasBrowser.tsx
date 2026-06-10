"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Obra } from "@/lib/types";
import { OBRA_STATUS } from "@/lib/types";
import ObraCard from "@/components/ObraCard";

export default function ObrasBrowser({ initial }: { initial: Obra[] }) {
  // Permite pré-filtrar via URL (ex.: links do painel do leitor: /obras?q=...&genre=...).
  const searchParams = useSearchParams();
  const [obras, setObras] = useState<Obra[]>(initial);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState(searchParams.get("q") ?? "");
  const [genre, setGenre] = useState(searchParams.get("genre") ?? "Todos");
  const [status, setStatus] = useState(searchParams.get("status") ?? "Todos");

  const genres = useMemo(() => {
    return ["Todos", ...Array.from(new Set(initial.map((o) => o.genre)))];
  }, [initial]);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (genre !== "Todos") params.set("genre", genre);
      if (status !== "Todos") params.set("status", status);
      try {
        const res = await fetch(`/api/obras?${params}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        setObras(data.obras ?? []);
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
  }, [q, genre, status]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar por título, autor ou tema…"
          className="w-full rounded-full border border-border bg-background px-5 py-2.5 text-sm focus:border-brand-green md:max-w-sm"
        />
        <div className="flex flex-wrap gap-3">
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="rounded-full border border-border bg-background px-4 py-2.5 text-sm"
            aria-label="Filtrar por gênero"
          >
            {genres.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-full border border-border bg-background px-4 py-2.5 text-sm"
            aria-label="Filtrar por status"
          >
            <option>Todos</option>
            {OBRA_STATUS.filter((s) => s !== "Rascunho").map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {loading && (
        <p className="mb-4 text-sm text-muted-foreground">Carregando…</p>
      )}

      {obras.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">
          Nenhuma obra encontrada com esses filtros.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {obras.map((o) => (
            <ObraCard key={o.id} obra={o} />
          ))}
        </div>
      )}
    </div>
  );
}
