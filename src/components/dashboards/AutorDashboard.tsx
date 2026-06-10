import Link from "next/link";
import { db } from "@/lib/mock-data";
import type { PublicUser } from "@/lib/types";
import { Badge, ButtonLink, StatusBadge } from "@/components/ui";
import StatCard from "./StatCard";

const STATUS_TONE = {
  Pendente: "yellow",
  Aceita: "green",
  "Em Andamento": "blue",
  Concluída: "green",
  Recusada: "neutral",
} as const;

export default function AutorDashboard({ user }: { user: PublicUser }) {
  const obras = db.obrasByAuthor(user.id);
  const contratacoes = db.contratacoesByAutor(user.id);
  const publicadas = obras.filter((o) => o.status === "Publicada").length;

  return (
    <div className="space-y-12">
      <div className="grid gap-4 sm:grid-cols-4">
        <StatCard label="Minhas obras" value={obras.length} />
        <StatCard label="Publicadas" value={publicadas} />
        <StatCard
          label="Buscando literata"
          value={obras.filter((o) => o.status === "Buscando Literata").length}
        />
        <StatCard label="Contratações" value={contratacoes.length} />
      </div>

      {/* Minhas obras */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-serif text-2xl text-foreground">Minhas obras</h2>
          <ButtonLink href="#nova-obra" variant="primary">
            + Nova obra
          </ButtonLink>
        </div>
        {obras.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground">
            Você ainda não cadastrou obras. Comece criando seu primeiro
            manuscrito.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Título</th>
                  <th className="px-4 py-3">Gênero</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Literata</th>
                </tr>
              </thead>
              <tbody>
                {obras.map((o) => (
                  <tr key={o.id} className="border-t border-border">
                    <td className="px-4 py-3 font-medium">
                      {o.status === "Rascunho" ? (
                        o.title
                      ) : (
                        <Link
                          href={`/obras/${o.id}`}
                          className="hover:text-brand-green"
                        >
                          {o.title}
                        </Link>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{o.genre}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={o.status} />
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {o.hiredLiterataName ?? "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Contratações */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-serif text-2xl text-foreground">
            Minhas contratações
          </h2>
          <Link
            href="/literatas"
            className="text-sm text-brand-green hover:underline"
          >
            Contratar literata →
          </Link>
        </div>
        {contratacoes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground">
            Você ainda não contratou nenhuma literata.{" "}
            <Link href="/literatas" className="text-brand-green hover:underline">
              Veja os serviços disponíveis.
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {contratacoes.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-border bg-background p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{c.literataName}</span>
                  <Badge tone={STATUS_TONE[c.status]}>{c.status}</Badge>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {c.servicoTitle}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Obra: {c.obraTitle}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Nova obra (demo) */}
      <section
        id="nova-obra"
        className="rounded-2xl border border-border bg-surface p-6"
      >
        <h2 className="font-serif text-xl text-foreground">
          Cadastrar nova obra
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Publique sua obra e depois contrate uma literata para revisar,
          formatar e lapidar seu texto.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <input
            placeholder="Título da obra"
            className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm"
          />
          <input
            placeholder="Gênero"
            className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm"
          />
          <textarea
            placeholder="Sinopse"
            rows={3}
            className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm sm:col-span-2"
          />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Demonstração: este formulário é ilustrativo (frontend).
        </p>
      </section>
    </div>
  );
}
