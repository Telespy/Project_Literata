import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui";
import { ROLE_DESCRIPTIONS } from "@/lib/types";

export const metadata: Metadata = {
  title: "Sobre",
  description: "A história e a missão da LITERATA.",
};

export default function SobrePage() {
  return (
    <main className="w-full">
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-green">
            Nossa história
          </span>
          <h1 className="mt-3 font-serif text-4xl text-brand-blue md:text-5xl">
            A essência da LITERATA
          </h1>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Nascida da paixão pela literatura e da necessidade de lapidar
            diamantes brutos, a LITERATA surgiu como uma ponte entre mentes
            criativas. Percebemos que muitas obras incríveis não atingiam todo
            o seu potencial por falta de um olhar técnico e detalhista.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Nosso intuito é criar um ecossistema seguro e sofisticado onde
            autores independentes encontram os melhores revisores, preparadores
            e diagramadores — as <strong>literatas</strong> — e onde leitores
            descobrem grandes histórias antes de todo mundo.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {(["leitor", "literata", "autor"] as const).map((role) => (
            <div
              key={role}
              className="overflow-hidden rounded-2xl border border-border"
            >
              <div className="p-6">
                <h2 className="font-serif text-2xl capitalize text-foreground">
                  {role}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {ROLE_DESCRIPTIONS[role]}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 text-center">
          <h2 className="font-serif text-2xl text-brand-blue">
            Faça parte dessa história
          </h2>
          <ButtonLink href="/auth/register" variant="primary">
            Criar minha conta
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
