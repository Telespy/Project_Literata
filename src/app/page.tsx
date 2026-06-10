import Link from "next/link";
import { db } from "@/lib/mock-data";
import ObraCard from "@/components/ObraCard";
import LiterataCard from "@/components/LiterataCard";
import { ButtonLink } from "@/components/ui";
import { ROLE_DESCRIPTIONS } from "@/lib/types";

export default function Home() {
  const obras = db.publicObras().slice(0, 4);
  const literatas = db.listUsersByRole("literata").slice(0, 4);

  return (
    <main className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="inline-block rounded-full bg-brand-green-soft px-3 py-1 text-xs font-medium text-brand-green-dark">
              Feito no Brasil
            </span>
            <h1 className="mt-5 font-serif text-4xl leading-tight text-brand-blue md:text-6xl">
              Onde grandes obras{" "}
              <span className="text-brand-green">ganham forma</span>.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              A LITERATA conecta <strong>autores</strong> que escrevem,{" "}
              <strong>literatas</strong> que lapidam — revisão, ortografia,
              formatação, diagramação — e <strong>leitores</strong> que
              descobrem. Tudo em um só lugar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/auth/register" variant="primary">
                Criar conta grátis
              </ButtonLink>
              <ButtonLink href="/obras" variant="ghost">
                Explorar obras
              </ButtonLink>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="relative grid grid-cols-2 gap-4">
              {db.publicObras().slice(0, 4).map((o, i) => (
                <div
                  key={o.id}
                  className={`overflow-hidden rounded-xl border border-border shadow-sm ${
                    i % 2 === 1 ? "mt-8" : ""
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={o.coverUrl}
                    alt={o.title}
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Como funciona / 3 papéis */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl text-brand-blue md:text-4xl">
            Três jeitos de viver a literatura
          </h2>
          <p className="mt-3 text-muted-foreground">
            Escolha seu papel ao criar sua conta. Você pode explorar a
            plataforma mesmo sem login.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {(
            [
              { role: "leitor", color: "brand-green", emoji: "📖" },
              { role: "literata", color: "brand-yellow", emoji: "✍️" },
              { role: "autor", color: "brand-blue", emoji: "🖋️" },
            ] as const
          ).map((item) => (
            <div
              key={item.role}
              className="rounded-2xl border border-border bg-background p-7"
            >
              <div className="text-3xl">{item.emoji}</div>
              <h3 className="mt-4 font-serif text-2xl capitalize text-foreground">
                {item.role}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {ROLE_DESCRIPTIONS[item.role]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Obras em destaque */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="font-serif text-3xl text-brand-blue">
                Obras em destaque
              </h2>
              <p className="mt-1 text-muted-foreground">
                Manuscritos em desenvolvimento e publicações recentes.
              </p>
            </div>
            <Link
              href="/obras"
              className="hidden text-sm font-medium text-brand-green hover:underline sm:block"
            >
              Ver todas →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {obras.map((o) => (
              <ObraCard key={o.id} obra={o} />
            ))}
          </div>
        </div>
      </section>

      {/* Literatas em destaque */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-serif text-3xl text-brand-blue">
              Literatas em destaque
            </h2>
            <p className="mt-1 text-muted-foreground">
              Profissionais bem avaliados, prontos para lapidar sua obra.
            </p>
          </div>
          <Link
            href="/literatas"
            className="hidden text-sm font-medium text-brand-green hover:underline sm:block"
          >
            Ver todos →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {literatas.map((l) => (
            <LiterataCard key={l.id} literata={l} />
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-brand-blue">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-16 text-center text-white">
          <h2 className="font-serif text-3xl md:text-4xl">
            Pronto para publicar com qualidade?
          </h2>
          <p className="max-w-xl text-white/80">
            Crie sua conta, escolha seu papel e faça parte do ecossistema
            literário brasileiro.
          </p>
          <ButtonLink href="/auth/register" variant="yellow">
            Começar agora
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
