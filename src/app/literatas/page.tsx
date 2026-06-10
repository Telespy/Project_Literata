import type { Metadata } from "next";
import { db } from "@/lib/mock-data";
import LiterataCard from "@/components/LiterataCard";
import ServicosBrowser from "@/components/ServicosBrowser";

export const metadata: Metadata = {
  title: "Literatas",
  description:
    "Encontre literatas para revisão, ortografia, formatação, diagramação e mais.",
};

export default function LiterataasPage() {
  const literatas = db.listUsersByRole("literata");
  const servicos = db.listServicos();

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-12">
      <header className="mb-10">
        <h1 className="font-serif text-4xl text-brand-blue">Literatas</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Profissionais que lapidam textos: revisão ortográfica e gramatical,
          preparação, formatação, diagramação e identidade visual. Contrate o
          serviço ideal para sua obra.
        </p>
      </header>

      <section className="mb-14">
        <h2 className="mb-5 font-serif text-2xl text-foreground">
          Profissionais em destaque
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {literatas.map((l) => (
            <LiterataCard key={l.id} literata={l} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-5 font-serif text-2xl text-foreground">
          Serviços disponíveis
        </h2>
        <ServicosBrowser initial={servicos} />
      </section>
    </main>
  );
}
