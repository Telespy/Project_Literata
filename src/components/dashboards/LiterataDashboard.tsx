import { db } from "@/lib/mock-data";
import type { PublicUser } from "@/lib/types";
import { Badge, ButtonLink, Stars } from "@/components/ui";
import ServicoCard from "@/components/ServicoCard";
import StatCard from "./StatCard";

const STATUS_TONE = {
  Pendente: "yellow",
  Aceita: "green",
  "Em Andamento": "blue",
  Concluída: "green",
  Recusada: "neutral",
} as const;

export default function LiterataDashboard({ user }: { user: PublicUser }) {
  const servicos = db.servicosByLiterata(user.id);
  const contratacoes = db.contratacoesByLiterata(user.id);
  const totalReviews = servicos.reduce((acc, s) => acc + s.reviews, 0);

  return (
    <div className="space-y-12">
      <div className="grid gap-4 sm:grid-cols-4">
        <StatCard label="Serviços ativos" value={servicos.length} />
        <StatCard
          label="Pedidos recebidos"
          value={contratacoes.length}
          hint={`${contratacoes.filter((c) => c.status === "Pendente").length} pendentes`}
        />
        <StatCard label="Avaliações" value={totalReviews} />
        <StatCard
          label="Nota média"
          value={user.rating ? user.rating.toFixed(1) : "—"}
        />
      </div>

      {/* Pedidos de contratação */}
      <section>
        <h2 className="mb-5 font-serif text-2xl text-foreground">
          Pedidos de contratação
        </h2>
        {contratacoes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground">
            Você ainda não recebeu pedidos. Capriche nos seus serviços para
            atrair autores!
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Autor</th>
                  <th className="px-4 py-3">Obra</th>
                  <th className="px-4 py-3">Serviço</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {contratacoes.map((c) => (
                  <tr key={c.id} className="border-t border-border">
                    <td className="px-4 py-3 font-medium">{c.autorName}</td>
                    <td className="px-4 py-3">{c.obraTitle}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {c.servicoTitle}
                    </td>
                    <td className="px-4 py-3">
                      <Badge tone={STATUS_TONE[c.status]}>{c.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Meus serviços */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-serif text-2xl text-foreground">Meus serviços</h2>
          <ButtonLink href="#novo-servico" variant="primary">
            + Novo serviço
          </ButtonLink>
        </div>
        {servicos.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground">
            Você ainda não publicou serviços. Crie seu primeiro anúncio para
            que autores possam te contratar.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {servicos.map((s) => (
              <ServicoCard key={s.id} servico={s} />
            ))}
          </div>
        )}
      </section>

      {/* Formulário (demo) de novo serviço */}
      <section
        id="novo-servico"
        className="rounded-2xl border border-border bg-surface p-6"
      >
        <h2 className="font-serif text-xl text-foreground">
          Publicar um novo serviço
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Divulgue seu trabalho — revisão, ortografia, formatação, diagramação —
          para que autores te encontrem e contratem.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <input
            placeholder="Título do serviço"
            className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm"
          />
          <input
            placeholder="Preço a partir de (R$)"
            className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm"
          />
          <textarea
            placeholder="Descrição do serviço"
            rows={3}
            className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm sm:col-span-2"
          />
        </div>
        <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          <Stars rating={user.rating ?? 0} /> · Demonstração: este formulário é
          ilustrativo (frontend).
        </p>
      </section>
    </div>
  );
}
